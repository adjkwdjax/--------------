from rest_framework import status
from rest_framework.decorators import api_view, permission_classes, renderer_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.renderers import JSONRenderer
from rest_framework.response import Response
from django.contrib.auth import authenticate, get_user_model, login as django_login, logout as django_logout
from django.contrib.sessions.models import Session
from django.utils import timezone
from django.shortcuts import get_object_or_404
from django.db.models import Count, Q
from decimal import Decimal, InvalidOperation

from .models import Article, ForumPost, ForumTopic, UserProfile


def _stub(name, **payload):
    return {"stub": True, "endpoint": name, **payload}


def _user_payload(user):
    profile, _ = UserProfile.objects.get_or_create(user=user)
    full_name = user.get_full_name().strip()

    return {
        "id": str(user.id),
        "username": full_name or user.get_username(),
        "email": user.email,
        "rating": float(profile.rate),
        "createdAt": user.date_joined.isoformat(),
    }


def _session_token(request):
    if not request.session.session_key:
        request.session.save()
    return request.session.session_key


def _bearer_session_user(request):
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        return None

    session_key = auth_header.replace("Bearer ", "", 1).strip()
    if not session_key:
        return None

    session = Session.objects.filter(session_key=session_key, expire_date__gte=timezone.now()).first()
    if not session:
        return None

    data = session.get_decoded()
    user_id = data.get("_auth_user_id")
    if not user_id:
        return None

    User = get_user_model()
    return User.objects.filter(pk=user_id).first()


def _resolve_request_user(request):
    if request.user.is_authenticated:
        return request.user
    return _bearer_session_user(request)


def _forum_topic_payload(topic):
    replies_count = getattr(topic, "replies_count", None)
    if replies_count is None:
        replies_count = topic.posts.count()

    return {
        "id": str(topic.id),
        "title": topic.title,
        "description": topic.description,
        "authorId": str(topic.author_id),
        "authorName": topic.author.get_full_name().strip() or topic.author.get_username(),
        "createdAt": topic.created_at.isoformat(),
        "repliesCount": replies_count,
        "isClosed": topic.is_closed,
    }


def _forum_post_payload(post):
    return {
        "id": str(post.id),
        "topicId": str(post.topic_id),
        "content": post.content,
        "authorId": str(post.author_id),
        "authorName": post.author.get_full_name().strip() or post.author.get_username(),
        "createdAt": post.created_at.isoformat(),
    }


@api_view(["GET"])
@renderer_classes([JSONRenderer])
def ping(request):
    return Response({"status": "ok"})


@api_view(["POST"])
@renderer_classes([JSONRenderer])
def auth_register(request):
    User = get_user_model()

    email = (request.data.get("email") or "").strip().lower()
    password = request.data.get("password") or ""
    username = (request.data.get("username") or request.data.get("name") or "").strip()

    if not email or not password:
        return Response(
            {"detail": "Email and password are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if User.objects.filter(email__iexact=email).exists():
        return Response(
            {"detail": "User with this email already exists."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if not username:
        username = email.split("@")[0]

    user = User.objects.create_user( 
        username=username,
        email=email,
        password=password,
    )

    django_login(request, user)
    return Response(
        {
            "token": _session_token(request),
            "user": _user_payload(user),
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(["POST"])
@renderer_classes([JSONRenderer])
def auth_login(request):
    User = get_user_model()

    email = (request.data.get("email") or "").strip().lower()
    password = request.data.get("password") or ""

    if not email or not password:
        return Response(
            {"detail": "Email and password are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user_by_email = User.objects.filter(email__iexact=email).first()
    if not user_by_email:
        return Response(
            {"detail": "Invalid credentials."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    user = authenticate(request, username=user_by_email.get_username(), password=password)
    if not user:
        return Response(
            {"detail": "Invalid credentials."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    django_login(request, user)
    return Response(
        {
            "token": _session_token(request),
            "user": _user_payload(user),
        }
    )


@api_view(["POST"])
@permission_classes([IsAuthenticated])
@renderer_classes([JSONRenderer])
def auth_logout(request):
    django_logout(request)
    return Response({"detail": "Logged out."})


@api_view(["GET"])
@permission_classes([IsAuthenticated])
@renderer_classes([JSONRenderer])
def auth_user(request):
    return Response(_user_payload(request.user))


@api_view(["GET"])
@renderer_classes([JSONRenderer])
def profile_public(request, pk):
    return Response(_stub("profile_public", profile_id=pk, rating=0))


@api_view(["PUT"])
@renderer_classes([JSONRenderer])
def profile_me_update(request):
    user = request.user
    if not user.is_authenticated:
        user = _bearer_session_user(request)
        if not user:
            return Response(
                {"detail": "Authentication credentials were not provided."},
                status=status.HTTP_401_UNAUTHORIZED,
            )

    email = request.data.get("email")
    username = request.data.get("username")
    rate_value = request.data.get("rate", request.data.get("rating"))

    if email is not None:
        email = str(email).strip().lower()
        if not email:
            return Response({"detail": "Email cannot be empty."}, status=status.HTTP_400_BAD_REQUEST)

        User = get_user_model()
        if User.objects.filter(email__iexact=email).exclude(pk=user.pk).exists():
            return Response({"detail": "User with this email already exists."}, status=status.HTTP_400_BAD_REQUEST)

        user.email = email

    if username is not None:
        username = str(username).strip()
        if not username:
            return Response({"detail": "Username cannot be empty."}, status=status.HTTP_400_BAD_REQUEST)
        user.username = username

    if email is not None or username is not None:
        user.save()

    if rate_value is not None:
        try:
            parsed_rate = Decimal(str(rate_value))
        except (InvalidOperation, TypeError):
            return Response({"detail": "Rate must be a valid number."}, status=status.HTTP_400_BAD_REQUEST)

        profile, _ = UserProfile.objects.get_or_create(user=user)
        profile.rate = parsed_rate
        profile.save(update_fields=["rate"])

    return Response(_user_payload(user))


@api_view(["GET"])
@renderer_classes([JSONRenderer])
def articles_list(request):
    articles = Article.objects.filter(is_published=True).select_related("author")

    results = [
        {
            "id": article.slug,
            "title": article.title,
            "excerpt": article.excerpt,
            "content": article.content,
            "authorId": str(article.author_id),
            "authorName": article.author.get_full_name().strip() or article.author.get_username(),
            "createdAt": article.created_at.isoformat(),
            "imageUrl": article.image_url or None,
            "tags": article.tags if isinstance(article.tags, list) else [],
        }
        for article in articles
    ]

    return Response(results)


@api_view(["GET"])
@renderer_classes([JSONRenderer])
def article_detail(request, slug):
    article = get_object_or_404(
        Article.objects.select_related("author").filter(is_published=True),
        slug=slug,
    )

    return Response(
        {
            "id": article.slug,
            "title": article.title,
            "excerpt": article.excerpt,
            "content": article.content,
            "authorId": str(article.author_id),
            "authorName": article.author.get_full_name().strip() or article.author.get_username(),
            "createdAt": article.created_at.isoformat(),
            "imageUrl": article.image_url or None,
            "tags": article.tags if isinstance(article.tags, list) else [],
        }
    )


@api_view(["GET"])
@renderer_classes([JSONRenderer])
def calendar_list(request):
    return Response(_stub("calendar_list", results=[]))


@api_view(["GET"])
@renderer_classes([JSONRenderer])
def categories_list(request):
    return Response(_stub("categories_list", results=[]))


@api_view(["GET", "POST"])
@renderer_classes([JSONRenderer])
def topics_list(request):
    if request.method == "GET":
        query = (request.query_params.get("q") or "").strip()
        topics = ForumTopic.objects.select_related("author").annotate(replies_count=Count("posts"))
        if query:
            topics = topics.filter(Q(title__icontains=query) | Q(description__icontains=query))
        return Response([_forum_topic_payload(topic) for topic in topics])

    user = _resolve_request_user(request)
    if not user:
        return Response(
            {"detail": "Authentication credentials were not provided."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    title = (request.data.get("title") or "").strip()
    description = (request.data.get("description") or "").strip()
    if not title or not description:
        return Response(
            {"detail": "Title and description are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    topic = ForumTopic.objects.create(
        title=title,
        description=description,
        author=user,
    )
    topic = ForumTopic.objects.select_related("author").get(pk=topic.pk)

    return Response(_forum_topic_payload(topic), status=status.HTTP_201_CREATED)


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@renderer_classes([JSONRenderer])
def topic_detail(request, pk):
    topic = get_object_or_404(ForumTopic.objects.select_related("author"), pk=pk)

    if request.method == "GET":
        return Response(_forum_topic_payload(topic))

    user = _resolve_request_user(request)
    if not user:
        return Response(
            {"detail": "Authentication credentials were not provided."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    if not (user.is_staff or user.id == topic.author_id):
        return Response({"detail": "You do not have permission to manage this topic."}, status=status.HTTP_403_FORBIDDEN)

    if request.method == "DELETE":
        topic.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    title = request.data.get("title")
    description = request.data.get("description")
    is_closed = request.data.get("isClosed", request.data.get("is_closed"))

    if title is not None:
        title = str(title).strip()
        if not title:
            return Response({"detail": "Title cannot be empty."}, status=status.HTTP_400_BAD_REQUEST)
        topic.title = title

    if description is not None:
        description = str(description).strip()
        if not description:
            return Response({"detail": "Description cannot be empty."}, status=status.HTTP_400_BAD_REQUEST)
        topic.description = description

    if is_closed is not None:
        topic.is_closed = bool(is_closed)

    topic.save()
    topic = ForumTopic.objects.select_related("author").annotate(replies_count=Count("posts")).get(pk=topic.pk)
    return Response(_forum_topic_payload(topic))


@api_view(["GET", "POST"])
@renderer_classes([JSONRenderer])
def topic_post_create(request, pk):
    topic = get_object_or_404(ForumTopic.objects.select_related("author"), pk=pk)

    if request.method == "GET":
        posts = ForumPost.objects.filter(topic=topic).select_related("author")
        return Response([_forum_post_payload(post) for post in posts])

    user = _resolve_request_user(request)
    if not user:
        return Response(
            {"detail": "Authentication credentials were not provided."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    if topic.is_closed and not user.is_staff and user.id != topic.author_id:
        return Response({"detail": "Topic is closed."}, status=status.HTTP_400_BAD_REQUEST)

    content = (request.data.get("content") or "").strip()
    if not content:
        return Response({"detail": "Content is required."}, status=status.HTTP_400_BAD_REQUEST)

    post = ForumPost.objects.create(topic=topic, author=user, content=content)
    post = ForumPost.objects.select_related("author").get(pk=post.pk)

    return Response(_forum_post_payload(post), status=status.HTTP_201_CREATED)


@api_view(["GET", "POST"])
@renderer_classes([JSONRenderer])
def listings(request):
    if request.method == "GET":
        return Response(_stub("listings_list", results=[]))

    if not request.user.is_authenticated:
        return Response({"detail": "Authentication credentials were not provided."}, status=status.HTTP_401_UNAUTHORIZED)

    return Response(
        _stub("listings_create", author_id=request.user.id, received=request.data),
        status=status.HTTP_201_CREATED,
    )


@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
@renderer_classes([JSONRenderer])
def diary_entries(request):
    if request.method == "GET":
        return Response(_stub("diary_list", user_id=request.user.id, results=[]))

    return Response(
        _stub("diary_create", user_id=request.user.id, received=request.data, note="Photo handling is a stub"),
        status=status.HTTP_201_CREATED,
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
@renderer_classes([JSONRenderer])
def dialogs_list(request):
    return Response(_stub("dialogs_list", user_id=request.user.id, results=[]))


@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
@renderer_classes([JSONRenderer])
def messages_with_user(request, user_id):
    if request.method == "GET":
        return Response(_stub("messages_thread", me=request.user.id, user_id=user_id, messages=[]))

    return Response(
        _stub("message_send", from_user=request.user.id, to_user=user_id, received=request.data),
        status=status.HTTP_201_CREATED,
    )
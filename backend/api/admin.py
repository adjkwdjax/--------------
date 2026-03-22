from django.contrib import admin
from .models import Article, ForumPost, ForumTopic, UserProfile


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
	list_display = ("user", "rate")
	search_fields = ("user__username", "user__email")


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
	list_display = ("title", "author", "is_published", "created_at")
	list_filter = ("is_published", "created_at")
	search_fields = ("title", "excerpt", "content", "author__username", "author__email")
	prepopulated_fields = {"slug": ("title",)}


@admin.register(ForumTopic)
class ForumTopicAdmin(admin.ModelAdmin):
	list_display = ("title", "author", "is_closed", "created_at")
	list_filter = ("is_closed", "created_at")
	search_fields = ("title", "description", "author__username", "author__email")


@admin.register(ForumPost)
class ForumPostAdmin(admin.ModelAdmin):
	list_display = ("id", "topic", "author", "created_at")
	list_filter = ("created_at",)
	search_fields = ("content", "topic__title", "author__username", "author__email")

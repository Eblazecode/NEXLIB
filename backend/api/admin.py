from django.contrib import admin
from .models import Enquiry, Feature, Institution, ResourceArticle, SitePage

@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ("institution","name","email","status","created_at")
    list_filter = ("status","institution_type","created_at")
    search_fields = ("institution","name","email","message")
    readonly_fields = ("created_at","updated_at")
    list_editable = ("status",)

@admin.register(SitePage)
class SitePageAdmin(admin.ModelAdmin):
    list_display = ("title","slug","is_published","updated_at")
    list_filter = ("is_published",)
    search_fields = ("title","slug","description")
    prepopulated_fields = {"slug":("title",)}

@admin.register(Feature)
class FeatureAdmin(admin.ModelAdmin):
    list_display = ("title","category","sort_order","is_published")
    list_filter = ("category","is_published")
    search_fields = ("title","summary","body")
    prepopulated_fields = {"slug":("title",)}

@admin.register(Institution)
class InstitutionAdmin(admin.ModelAdmin):
    list_display = ("name","institution_type","is_approved_for_publication","is_published")
    list_filter = ("institution_type","is_approved_for_publication","is_published")
    search_fields = ("name","summary","story")
    prepopulated_fields = {"slug":("name",)}

@admin.register(ResourceArticle)
class ResourceArticleAdmin(admin.ModelAdmin):
    list_display = ("title","category","is_published","published_at")
    list_filter = ("category","is_published")
    search_fields = ("title","excerpt","body")
    prepopulated_fields = {"slug":("title",)}

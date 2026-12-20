from django.contrib import admin
from .models import Enquiry

@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ("institution","name","email","status","created_at")
    list_filter = ("status","institution_type","created_at")
    search_fields = ("institution","name","email","message")
    readonly_fields = ("created_at","updated_at")
    list_editable = ("status",)

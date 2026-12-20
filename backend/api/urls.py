from django.urls import path
from .views import EnquiryCreateView, HealthView

urlpatterns = [
    path("health/", HealthView.as_view(), name="health"),
    path("enquiries/", EnquiryCreateView.as_view(), name="enquiry-create"),
]

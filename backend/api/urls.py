from django.urls import path
from .views import EnquiryCreateView, HealthView, PublishedFeatureListView, PublishedInstitutionListView, PublishedPageView, PublishedResourceListView

urlpatterns = [
    path("health/", HealthView.as_view(), name="health"),
    path("enquiries/", EnquiryCreateView.as_view(), name="enquiry-create"),
    path("content/pages/<slug:slug>/", PublishedPageView.as_view(), name="published-page"),
    path("content/features/", PublishedFeatureListView.as_view(), name="published-features"),
    path("content/institutions/", PublishedInstitutionListView.as_view(), name="published-institutions"),
    path("content/resources/", PublishedResourceListView.as_view(), name="published-resources"),
]

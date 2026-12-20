from django.db import models

class Enquiry(models.Model):
    name = models.CharField(max_length=160)
    email = models.EmailField()
    institution = models.CharField(max_length=200)
    role = models.CharField(max_length=160, blank=True)
    institution_type = models.CharField(max_length=100, blank=True)
    library_size = models.CharField(max_length=100, blank=True)
    interests = models.JSONField(default=list, blank=True)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, default="new", choices=[("new","New"),("contacted","Contacted"),("qualified","Qualified"),("closed","Closed")])
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta:
        ordering = ["-created_at"]
    def __str__(self):
        return f"{self.institution} — {self.name}"

class SitePage(models.Model):
    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=180)
    description = models.CharField(max_length=320, blank=True)
    content = models.JSONField(default=dict, blank=True, help_text="Structured page content, including hero and sections.")
    is_published = models.BooleanField(default=False)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta:
        ordering = ["slug"]
    def __str__(self):
        return self.title

class Feature(models.Model):
    title = models.CharField(max_length=160)
    slug = models.SlugField(unique=True)
    summary = models.CharField(max_length=320)
    body = models.TextField(blank=True)
    category = models.CharField(max_length=100, blank=True)
    sort_order = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=False)
    class Meta:
        ordering = ["sort_order", "title"]
    def __str__(self):
        return self.title

class Institution(models.Model):
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    institution_type = models.CharField(max_length=100, blank=True)
    summary = models.CharField(max_length=320, blank=True)
    story = models.TextField(blank=True)
    website_url = models.URLField(blank=True)
    logo_url = models.URLField(blank=True, help_text="Use an approved public logo URL. Do not publish without permission.")
    is_approved_for_publication = models.BooleanField(default=False)
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        ordering = ["name"]
    def __str__(self):
        return self.name

class ResourceArticle(models.Model):
    title = models.CharField(max_length=220)
    slug = models.SlugField(unique=True)
    excerpt = models.CharField(max_length=360)
    body = models.TextField()
    category = models.CharField(max_length=100, blank=True)
    cover_image_url = models.URLField(blank=True)
    is_published = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta:
        ordering = ["-published_at", "-created_at"]
    def __str__(self):
        return self.title

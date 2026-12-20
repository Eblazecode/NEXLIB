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

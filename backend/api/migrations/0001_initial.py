from django.db import migrations, models

class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [migrations.CreateModel(name="Enquiry",fields=[("id",models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name="ID")),("name",models.CharField(max_length=160)),("email",models.EmailField(max_length=254)),("institution",models.CharField(max_length=200)),("role",models.CharField(blank=True,max_length=160)),("institution_type",models.CharField(blank=True,max_length=100)),("library_size",models.CharField(blank=True,max_length=100)),("interests",models.JSONField(blank=True,default=list)),("message",models.TextField(blank=True)),("status",models.CharField(choices=[("new","New"),("contacted","Contacted"),("qualified","Qualified"),("closed","Closed")],default="new",max_length=20)),("created_at",models.DateTimeField(auto_now_add=True)),("updated_at",models.DateTimeField(auto_now=True))],options={"ordering":["-created_at"]})]

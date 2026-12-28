
from django.db import models


class Project(models.Model):
    STATUS_CHOICES = [
        ('Green', 'Green'),
        ('Yellow', 'Yellow'),
        ('Red', 'Red'),
    ]

    name = models.CharField(max_length=200)
    customer = models.CharField(max_length=150)
    project_code = models.CharField(max_length=50, unique=True)
    stage = models.CharField(max_length=100)
    owner = models.CharField(max_length=100)
    start_date = models.DateField(null=True, blank=True)
    due_date = models.DateField(null=True, blank=True)
    progress = models.IntegerField(default=0)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Green')

    def __str__(self):
        return self.name


class WorkOrder(models.Model):
    order_number = models.CharField(max_length=50, unique=True)
    product_name = models.CharField(max_length=150)
    production_line = models.CharField(max_length=100)
    planned_quantity = models.IntegerField(default=0)
    completed_quantity = models.IntegerField(default=0)
    rejected_quantity = models.IntegerField(default=0)
    shift = models.CharField(max_length=50)
    status = models.CharField(max_length=50, default='In Progress')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.order_number


class QualityIssue(models.Model):
    issue_number = models.CharField(max_length=50, unique=True)
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=100)
    severity = models.CharField(max_length=50)
    description = models.TextField()
    root_cause = models.TextField(blank=True)
    corrective_action = models.TextField(blank=True)
    status = models.CharField(max_length=50, default='Open')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.issue_number


class Supplier(models.Model):
    name = models.CharField(max_length=150)
    supplier_code = models.CharField(max_length=50, unique=True)
    contact_person = models.CharField(max_length=100, blank=True)
    email = models.EmailField(blank=True)
    delivery_score = models.FloatField(default=0)
    quality_score = models.FloatField(default=0)
    status = models.CharField(max_length=50, default='Active')

    def __str__(self):
        return self.name


class InventoryItem(models.Model):
    item_code = models.CharField(max_length=50, unique=True)
    item_name = models.CharField(max_length=150)
    category = models.CharField(max_length=100)
    quantity = models.IntegerField(default=0)
    minimum_stock = models.IntegerField(default=0)
    unit = models.CharField(max_length=30, default='Units')
    location = models.CharField(max_length=100)

    def __str__(self):
        return self.item_name


class ServiceRequest(models.Model):
    request_number = models.CharField(max_length=50, unique=True)
    customer_name = models.CharField(max_length=150)
    issue = models.TextField()
    request_type = models.CharField(max_length=100)
    priority = models.CharField(max_length=50, default='Medium')
    status = models.CharField(max_length=50, default='Open')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.request_number


class Document(models.Model):
    title = models.CharField(max_length=200)
    document_type = models.CharField(max_length=100)
    version = models.CharField(max_length=30, default='1.0')
    description = models.TextField(blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

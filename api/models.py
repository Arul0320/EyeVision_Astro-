
from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    old_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    category = models.CharField(max_length=100, db_index=True)
    skill_level = models.CharField(max_length=50)
    brand = models.CharField(max_length=100, db_index=True)
    stock = models.IntegerField(default=0)
    rating = models.FloatField(default=0.0)
    reviews_count = models.IntegerField(default=0)
    images = models.JSONField(default=list)
    specifications = models.JSONField(default=dict)
    is_best_seller = models.BooleanField(default=False)
    is_featured = models.BooleanField(default=False)

    def __str__(self):
        return self.name

class Order(models.Model):
    order_id = models.CharField(max_length=50, unique=True)
    full_name = models.CharField(max_length=255)
    email = models.EmailField()
    address = models.TextField()
    city = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    total_price = models.DecimalField(max_digits=12, decimal_places=2)
    items_json = models.JSONField()
    status = models.CharField(
        max_length=20,
        default="pending",
        choices=[
            ("pending","Pending"),
            ("confirmed","Confirmed"),
            ("shipped","Shipped"),
            ("delivered","Delivered"),
            ("cancelled","Cancelled"),
        ]
    )

    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    def __str__(self):
        return self.order_id

from django.db import models
from decimal import Decimal
from django.core.validators import MinValueValidator

class FoodItem(models.Model):
    name = models.CharField(max_length=150)
    description = models.TextField()
    image = models.ImageField(upload_to='foods/')
    category = models.ForeignKey(
        'categories.Category',
        on_delete=models.PROTECT,
        related_name='foods',
    )
    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal("0.01"))],
    )
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

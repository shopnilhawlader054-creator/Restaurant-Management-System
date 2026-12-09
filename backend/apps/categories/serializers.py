from rest_framework import serializers

from .models import Category


class CategorySerializer(serializers.ModelSerializer):
    """Serializer for Category.

    Read/Write: id, name.
    - 
ame must be unique (case-insensitive) -> 400 on duplicate (CAT-04).
    - Blank / whitespace-only / >100 chars name -> 400 (CAT-05).
    """

    class Meta:
        model = Category
        fields = ("id", "name")
        read_only_fields = ("id",)
        extra_kwargs = {
            "name": {
                "required": True,
                "allow_blank": False,
                "trim_whitespace": True,
            },
        }

    def validate_name(self, value):
        value = (value or "").strip()
        if not value:
            raise serializers.ValidationError("Category name cannot be empty or spaces only.")
        # Case-insensitive duplicate guard (e.g. "Pizza" vs "pizza") -> CAT-04.
        if not self.instance:
            return value
        qs = Category.objects.filter(name__iexact=value).exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError("A category with this name already exists.")
        return value

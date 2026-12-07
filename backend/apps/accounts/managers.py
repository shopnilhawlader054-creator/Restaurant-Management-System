from django.contrib.auth.models import UserManager


class CustomUserManager(UserManager):

    def create_superuser(self, username, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        extra_fields["role"] = "ADMIN"

        return self.create_user(
            username=username,
            email=email,
            password=password,
            **extra_fields
        )
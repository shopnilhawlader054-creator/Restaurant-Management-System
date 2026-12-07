from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *


router = DefaultRouter()
# router.register(r'endpoint', ViewSet, basename='endpoint')

urlpatterns = [
    path('', include(router.urls)),
]

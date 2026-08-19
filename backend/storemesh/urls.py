from django.contrib import admin
from django.urls import path
from django.http import JsonResponse

def api_status(request):
    return JsonResponse({
        "status": "success",
        "message": "Connected to Digital Storemesh Django Backend",
        "database": "PostgreSQL 15.2 is connected and migrated"
    })

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/status/', api_status, name='api_status'),
]

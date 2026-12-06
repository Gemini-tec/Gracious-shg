from django.urls import path

from .admin_views import AdminAssistantView
from .views import AssistantView


urlpatterns = [
    path('', AssistantView.as_view(), name='assistant', ),
    path('admin/', AdminAssistantView.as_view(), name='admin-assistant', ),
]

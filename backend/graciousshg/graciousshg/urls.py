from django.contrib import admin
from django.urls import path, include


urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/members/', include('members.urls')),
    
    path('api/savings/', include('savings.urls')),
    
    path('api/loans/', include('loans.urls')),
    
    path('api/transactions/', include('transactions.urls')),
    
    path('api/assistant/', include('assistant.urls')),
    # PAYMENT URLS
    path('api/payments/', include('payments.urls')),
    # MPESA URLS
    path('api/mpesa/', include('payments.mpesa_urls')),
    
    #CONTACT URLS
    path('api/contact/', include('contact.urls')),
]
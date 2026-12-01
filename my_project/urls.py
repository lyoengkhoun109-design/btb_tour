"""
URL configuration for my_project project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from . import views

from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.home),
    path('my_app/', include('my_app.urls')),
     # Place Detail Page
    path('place/detail/', views.place_detail, name='place_detail'),
    #food Detail page
    path('food/detail/',views.food_detail,name='food_detail'),
    #service Detail page
    path('service/detail/',views.service_detail,name='service_detail'),
    #hotel Detail page
    path('hotel/detail/',views.hotel_detail,name='hotel_detail'),
    
    path('hotel/', views.hotel),
    path('service/', views.service),
    path('battambang/', views.battambang),
    path('emergency/', views.emergency),
    path('language/', views.language),
    path('login/', views.login),

]

# for image in card
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

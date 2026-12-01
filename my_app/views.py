from django.shortcuts import render
from .models import card_food, card_place, categoryPlace, card_service, card_hotel

# Create your views here.

def place(request):
    card_places=card_place.objects.all()
    categoryPlaces=categoryPlace.objects.all()
    context = {
        'card_places' : card_places,
        'categoryPlaces' : categoryPlaces,
    }
    return render(request, 'placenavbar.html', context)

def food(request):
    selected_category = request.GET.get('category', 'all')
    card_foods=card_food.objects.all()
    context={'card_foods' : card_foods}
    return render(request,'foodnavbar.html',context)

def food_detail(request):
  return render(request, 'foodnavbar.html')


def service(request):
    card_services = card_service.objects.all()
<<<<<<< HEAD

    service_categories = (
        card_service.objects
        .exclude(category__isnull=True)
        .exclude(category__exact='')
        .values_list('category', flat=True)
        .distinct()
    )

    context = {
        'card_services': card_services,
        'service_categories': service_categories,
    }

    return render(request, 'servicenavbar.html', context)





def hotel(request):
    selected_category = request.GET.get('category', 'all')
    card_hotels = card_hotel.objects.all()
    context={'card_hotels' : card_hotel}
    return render(request,'hotelnavbar.html',context)

def hotel_detail(request):
  return render(request, 'hotelnavbar.html')
  
=======
    context = { 'card_services': card_services }
    return render(request, 'servicenavbar.html', context)
>>>>>>> 4a17c9d1c583a157ba984f2978050ada0d93b17a

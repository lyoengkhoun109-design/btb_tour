from django.shortcuts import render
from my_app.models import card_place, card_hotel, card_food, ChoicePlace, ChoiceHotel, ChoiceFood

# Create your views here.
def home(request):
    context = {
       "card_places" : card_place.objects.all(),
       "card_hotels" : card_hotel.objects.all(),
       "card_foods" : card_food.objects.all(),
       "ChoicePlaces" : ChoicePlace.objects.all(),
       "ChoiceHotels" : ChoiceHotel.objects.all(),
       "ChoiceFoods" : ChoiceFood.objects.all(),
    }
    return render(request, 'home.html', context)

def hotel(request):
    return render(request, 'hotelnavbar.html')

def service(request):
    return render(request, 'servicenavbar.html')

def battambang(request):
    return render(request, 'battambangnavbar.html')

def emergency(request):
    return render(request, 'emergency.html')

def language(request):
    return render(request, 'languages.html')

def login(request):
    return render(request, 'login.html')

# def place_detail(request):
#     return render(
#         request,
#         'place.html/mountain.html/1.sompovmountain.html'
#     )
# def food_detail(request):
#   return render(request, 'foodnavbar.html')
# def service_detail(request):
#   return render(request, 'servicenavbar.html')
# def hotel_detail(request):
#   return render(request, 'hotelnavbar.html')


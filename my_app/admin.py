from django.contrib import admin
from .models import card_place, card_food, categoryPlace, card_service, card_hotel, categoryFood, categoryService, categoryHotel
# Register your models here.

admin.site.register(card_place)
admin.site.register(categoryPlace)
admin.site.register(card_food)
admin.site.register(card_service)
admin.site.register(card_hotel)
admin.site.register(categoryFood)
admin.site.register(categoryService)
admin.site.register(categoryHotel)


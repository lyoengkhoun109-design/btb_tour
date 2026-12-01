from django.db import models

# Create your models here.
class categoryPlace(models.Model):
   category_type = models.CharField(max_length=50)
   def __str__(self):
    return self.category_type

class card_place(models.Model):
    image = models.ImageField(upload_to='images/', blank=True, null=True )
    name = models.CharField(max_length=150)
    descriptions = models.TextField(default='')
    destination = models.CharField(max_length=20)
    location = models.CharField(max_length=200)
    kind = models.CharField(max_length=100)
    rating = models.CharField(max_length=40)
    categoryPlace=models.ForeignKey(to=categoryPlace, on_delete=models.CASCADE, blank=True, null=True)

    def __str__(self):
        return self.name

class categoryFood(models.Model):
   category_type = models.CharField(max_length=50)
   def __str__(self):
    return self.category_type
    
class card_food(models.Model):
  name = models.CharField(max_length=200,unique=True)
  image = models.ImageField(upload_to='images/', blank=True, null=True)
  category = models.CharField(max_length=100, blank=True)
  typefood=models.CharField(max_length=100,blank=True)
  description = models.TextField(blank=True)
  rating = models.CharField(max_length=40,blank=True)
  price = models.DecimalField(max_digits=8, decimal_places=2, default=0)
  categoryFood=models.ForeignKey(to=categoryFood, on_delete=models.CASCADE, blank=True, null=True)

  def __str__(self):
    return self.name
  
class categoryService(models.Model):
   category_type = models.CharField(max_length=50)
   def __str__(self):
    return self.category_type
     
class card_service(models.Model):
    name = models.CharField(max_length=200,unique=True)
    image = models.ImageField(upload_to='images/', blank=True, null=True)
    category= models.CharField(max_length=100, blank=True)
    types=models.CharField(max_length=100,blank=True)
    descriptionss = models.TextField(blank=True)
    ratings = models.CharField(max_length=40,blank=True)
    prices = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    categoryService=models.ForeignKey(to=categoryService, on_delete=models.CASCADE, blank=True, null=True)

    def __str__(self):
      return self.name
  
  
class categoryHotel(models.Model):
   category_type = models.CharField(max_length=50)
   def __str__(self):
    return self.category_type
    
class card_hotel(models.Model):
    name = models.CharField(max_length=200,unique=True)
    image = models.ImageField(upload_to='images/', blank=True, null=True)
    category= models.CharField(max_length=100, blank=True)
    type=models.CharField(max_length=100,blank=True)
    description = models.TextField(blank=True)
    rating = models.CharField(max_length=40,blank=True)
    price = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    categoryHotel=models.ForeignKey(to=categoryHotel, on_delete=models.CASCADE, blank=True, null=True)
  
    def __str__(self):
      return self.name
  
  


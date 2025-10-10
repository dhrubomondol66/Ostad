from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required, user_passes_test
from django.contrib import messages
from .models import Book, Category, Review
from .forms import UserRegisterForm, BookForm, ReviewForm
from django.contrib.auth.models import User

# Check if user is admin
def is_admin(user):
    return user.is_superuser

def book_list(request):
    books = Book.objects.all()
    categories = Category.objects.all()
    query = request.GET.get('q')
    category_id = request.GET.get('category')

    if query:
        books = books.filter(title__icontains=query) | books.filter(author__icontains=query)
    if category_id:
        books = books.filter(category_id=category_id)

    return render(request, 'library/book_list.html', {
        'books': books,
        'categories': categories,
        'query': query,
        'selected_category': category_id,
    })

def book_detail(request, pk):
    book = get_object_or_404(Book, pk=pk)
    reviews = book.reviews.all()
    avg_rating = book.average_rating()
    return render(request, 'library/book_details.html', {
        'book': book,
        'reviews': reviews,
        'avg_rating': avg_rating,
    })


@user_passes_test(is_admin)
def add_book(request):
    if request.method == 'POST':
        form = BookForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            messages.success(request, 'Book added successfully!')
            return redirect('book_list')
    else:
        form = BookForm()
    return render(request, 'library/add_book.html', {'form': form})

def register(request):
    if request.method == 'POST':
        form = UserRegisterForm(request.POST)
        if form.is_valid():
            form.save()
            username = form.cleaned_data.get('username')
            messages.success(request, f'Account created for {username}!')
            return redirect('login')
    else:
        form = UserRegisterForm()
    return render(request, 'library/register.html', {'form': form})

def user_login(request):
    if request.method == 'POST':
        identifier = request.POST.get('identifier')
        password = request.POST.get('password')

        user_obj = None
        
        try:
            user_obj = User.objects.get(username=identifier)
        except User.DoesNotExist:
            try:
                user_obj = User.objects.get(email=identifier)
            except User.DoesNotExist:
                user_obj = None

        if user_obj:
            user = authenticate(request, username=user_obj.username, password=password)
            if user:
                login(request, user)
                return redirect('book_list')
            else:
                messages.error(request, 'Invalid username/email or password.')
        else:
            messages.error(request, 'User not found.')

    return render(request, 'library/login.html')

@login_required
def user_logout(request):
    logout(request)
    return redirect('book_list')

@login_required
def add_review(request, book_id):
    book = get_object_or_404(Book, id=book_id)
    if request.method == 'POST':
        form = ReviewForm(request.POST)
        if form.is_valid():
            review = form.save(commit=False)
            review.book = book
            review.user = request.user
            review.save()
            messages.success(request, 'Review added successfully!')
            return redirect('book_detail', pk=book.id)
    else:
        form = ReviewForm()
    return render(request, 'library/add_review.html', {'form': form, 'book': book})
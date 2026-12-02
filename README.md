# Final Project Notes and Explanations

## Test the Book List API Endpoint

To retrieve the list of books available in the shop, use the following PowerShell command:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/" -Method Get
```

---

## Test the Get Book Details by ISBN API Endpoint

To retrieve details of a specific book using its ISBN, use the following PowerShell command:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/isbn/1234567890" -Method Get
```

---

## Test the Get all books of an Author by Author Name API Endpoint

To retrieve details of all the books by a specific author using the author name, use the following PowerShell command:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/author/testauthor" -Method Get
```

---

## Test the Get all books based on a title

To find all books with the given title, use the following PowerShell command:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/title/The Divine Comedy" -Method Get
```

---

## Test the User Registration API Endpoint

To register a new user, use the following PowerShell command:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/register" -Method Post -ContentType "application/json" -Body '{"username": "newuser", "password": "mypassword"}'
```

---

## Test to see all Registered Users

To see all registered users, use the following Powershell command:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/customer/users" -Method Get
```

---

## Test the User Login API Endpoint

To login as a registered user, use the following Powershell command:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/customer/login" -Method Post -ContentType "application/json" -Body '{"username": "newuser", "password": "mypassword"}'
```

---

## Allows a User to Add or Modify a Review

To add a review or modify a review as a registered user, use the following Powershell command: 
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/customer/auth/review/1" -Method Put -ContentType "application/json" -Headers @{ Authorization = "Bearer $token" } -Body @{ review = "This is the initial review." } | ConvertTo-Json
```

## Allows a User to Delete a Review

To delete a review as a registered user using the books ISBN(book id number), use the following Powershell command:
```powershell
Invoke-RestMethon -Uri "http://localhost:5000/customer/auth/review/$isbn" -Method Delete -Headers
@{ Authorization = "Bearer $token" }
ConvertTo-Json
```



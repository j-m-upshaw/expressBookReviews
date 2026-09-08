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
Invoke-RestMethod -Uri "http://localhost:5000/isbn/1234567890" -Method 
```

---
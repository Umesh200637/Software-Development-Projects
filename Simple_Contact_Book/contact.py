contacts = []

while True:
    print("\n===== CONTACT BOOK =====")
    print("1. Add Contact")
    print("2. View Contacts")
    print("3. Search Contact")
    print("4. Delete Contact")
    print("5. Exit")

    choice = input("Enter your choice: ")

    if choice == "1":
        name = input("Enter Name: ")
        phone = input("Enter Phone Number: ")
        email = input("Enter Email: ")

        contacts.append({
            "name": name,
            "phone": phone,
            "email": email
        })

        print("Contact added successfully!")

    elif choice == "2":
        if len(contacts) == 0:
            print("No contacts found.")
        else:
            print("\n----- Contact List -----")
            for contact in contacts:
                print("Name :", contact["name"])
                print("Phone:", contact["phone"])
                print("Email:", contact["email"])
                print()

    elif choice == "3":
        search_name = input("Enter name to search: ")

        found = False
        for contact in contacts:
            if contact["name"].lower() == search_name.lower():
                print("Name :", contact["name"])
                print("Phone:", contact["phone"])
                print("Email:", contact["email"])
                found = True

        if not found:
            print("Contact not found.")

    elif choice == "4":
        delete_name = input("Enter name to delete: ")

        found = False
        for contact in contacts:
            if contact["name"].lower() == delete_name.lower():
                contacts.remove(contact)
                found = True
                print("Contact deleted successfully!")
                break

        if not found:
            print("Contact not found.")

    elif choice == "5":
        print("Exiting...")
        break

    else:
        print("Invalid choice!")
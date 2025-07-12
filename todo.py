import json
import os

FILE = "todo.json"

def load_tasks():
    if not os.path.exists(FILE):
        return []
    with open(FILE, "r") as f:
        return json.load(f)

def save_tasks(tasks):
    with open(FILE, "w") as f:
        json.dump(tasks, f, indent=2)

def show_tasks(tasks):
    print("\n📌 B O S S M   T O D O   A P P")
    if not tasks:
        print("No tasks yet.")
    for i, task in enumerate(tasks, 1):
        print(f"{i}. [ ] {task}")

def main():
    tasks = load_tasks()
    while True:
        show_tasks(tasks)
        print("\nChoose:\n1 - Add task\n2 - Delete task\n3 - Show tasks\n0 - Exit")
        choice = input("> ").strip()
        if choice == "1":
            task = input("Enter new task: ").strip()
            if task:
                tasks.append(task)
                save_tasks(tasks)
        elif choice == "2":
            try:
                num = int(input("Task number to delete: "))
                if 1 <= num <= len(tasks):
                    tasks.pop(num - 1)
                    save_tasks(tasks)
            except:
                print("Invalid input.")
        elif choice == "3":
            continue
        elif choice == "0":
            break
        else:
            print("Invalid option.")

if __name__ == "__main__":
    main()

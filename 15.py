import matplotlib.pyplot as plt
import tkinter as tk
from tkinter import messagebox
import datetime

# Sample prices
prices = {
    "Kurti": {"S": 500, "M": 600, "L": 700, "XL": 800, "XXL": 900},
    "Saree": {"SILK": 1500, "COTTON": 1000, "GEORGETTE": 1200},
    "Dress": {"CASUAL": 1000, "PARTY": 1500, "FORMAL": 2000},
    "Tops": {"S": 400, "M": 500, "L": 600, "XL": 700, "XXL": 800},
    "Jeans": {"28": 1000, "30": 1100, "32": 1200, "34": 1300, "36": 1400},
    "Footwear": {"FLATS": 500, "HEELS": 800, "SNEAKERS": 1200},
    "Accessories": {"EARRINGS": 300, "HANDBAGS": 1000, "WATCHES": 2000}
}

# Global variables
total = 0
purchases = []
user_name = ""
step = 0
selected_category = ""
selected_type = ""
waiting_to_exit = False

# GUI setup
window = tk.Tk()
window.title("🛍️ FASHO WOMEN Chatbot")
window.geometry("600x500")
window.configure(bg="#FDEDEC")

chat_frame = tk.Frame(window, bg="#FFF8DC", bd=2, relief=tk.SOLID)
chat_frame.pack(padx=10, pady=10, fill=tk.BOTH, expand=True)

chat_area = tk.Text(chat_frame, bg="#FFF8DC", fg="#333", font=("Arial", 11), wrap=tk.WORD, state=tk.DISABLED)
chat_area.pack(padx=5, pady=5, fill=tk.BOTH, expand=True)

entry = tk.Entry(window, width=80, font=("Arial", 12))
entry.pack(padx=10, pady=(0, 10), side=tk.LEFT, fill=tk.X, expand=True, ipady=10)

send_button = tk.Button(window, text="SEND", command=lambda: handle_chat(), bg="#F1948A", fg="white", font=("Arial", 14, "bold"),width=10, height=2)
send_button.pack(padx=(0, 10), pady=(0, 10), side=tk.RIGHT)

# Text styling
chat_area.tag_configure("bot", foreground="purple")
chat_area.tag_configure("user", foreground="blue")
chat_area.tag_configure("system", foreground="green")

def insert_chat(text, sender="bot"):
    chat_area.configure(state=tk.NORMAL)
    prefix = "👗 Chatbot: " if sender == "bot" else "🧟 You: "
    tag = "bot" if sender == "bot" else "user"
    chat_area.insert(tk.END, f"\n{prefix}{text}\n", tag)
    chat_area.configure(state=tk.DISABLED)
    chat_area.see(tk.END)

def reset_chat():
    global total, purchases, user_name, step, selected_category, selected_type, waiting_to_exit
    total = 0
    purchases = []
    user_name = ""
    step = 0
    selected_category = ""
    selected_type = ""
    waiting_to_exit = False
    chat_area.configure(state=tk.NORMAL)
    chat_area.delete("1.0", tk.END)
    chat_area.configure(state=tk.DISABLED)
    insert_chat("Welcome to 🛍FASHO WOMEN! What's your name?", "bot")

def show_bill():
    global total, purchases, user_name
    now = datetime.datetime.now()
    safe_name = user_name.lower().replace(" ", "_") if user_name else "guest"
    filename = f"{safe_name}_bill_{now.strftime('%Y%m%d_%H%M%S')}.txt"
    if total > 0:
        insert_chat("Here's your final bill summary:", "bot")
        chat_area.configure(state=tk.NORMAL)
        chat_area.insert(tk.END, "--------------------------------------------------\n", "system")
        chat_area.insert(tk.END, "️ FASHO WOMEN - Final Bill Summary\n", "system")
        chat_area.insert(tk.END, "--------------------------------------------------\n", "system")
        chat_area.insert(tk.END, "Item       | Type/Size   | Quantity | Price  | Total \n", "system")
        chat_area.insert(tk.END, "--------------------------------------------------\n", "system")
        for item in purchases:
            line = f"{item['Item']:10} | {item['Size/Type']:10} | {item['Quantity']:8} | Rs.{item['Price']:6} | Rs.{item['Total']:6}\n"
            chat_area.insert(tk.END, line, "system")
        chat_area.insert(tk.END, "--------------------------------------------------\n", "system")
        chat_area.insert(tk.END, f"TOTAL AMOUNT TO PAY: Rs.{total}\n", "system")
        chat_area.insert(tk.END, "️ Thank you for shopping with FASHO WOMEN!\n", "system")
        chat_area.insert(tk.END, "--------------------------------------------------\n", "system")
        chat_area.configure(state=tk.DISABLED)
        try:
            with open(filename, "w", encoding="utf-8") as file:  # <-- FIXED ENCODING
                file.write("--------------------------------------------------\n")
                file.write("️ FASHO WOMEN - Final Bill Summary\n")
                file.write("--------------------------------------------------\n")
                file.write("Item       | Type/Size   | Quantity | Price  | Total \n")
                file.write("--------------------------------------------------\n")
                for item in purchases:
                    line = f"{item['Item']:10} | {item['Size/Type']:10} | {item['Quantity']:8} | Rs.{item['Price']:6} | Rs.{item['Total']:6}\n"
                    file.write(line)
                file.write("--------------------------------------------------\n")
                file.write(f"TOTAL AMOUNT TO PAY: Rs.{total}\n")
                file.write("️ Thank you for shopping with FASHO WOMEN!\n")
                file.write("--------------------------------------------------\n")
            insert_chat(f"(Saved bill to {filename})", "bot")
        except Exception as e:
            insert_chat(f"Error saving bill: {str(e)}", "system")
def show_spending_chart():
    if not purchases:
        messagebox.showinfo("No Purchases", "You haven't purchased anything yet.")
        return

    category_totals = {}
    for item in purchases:
        category = item["Item"]
        category_totals[category] = category_totals.get(category, 0) + item["Total"]

    labels = list(category_totals.keys())
    amounts = list(category_totals.values())

    plt.figure(figsize=(6,6))
    plt.pie(amounts, labels=labels, autopct='%1.1f%%', startangle=140)
    plt.title(f" {user_name}'s Category-wise Spending")
    plt.axis('equal')  # Equal aspect ratio ensures the pie is circular.
    plt.show()


def handle_chat():
    global step, user_name, selected_category, selected_type, total, purchases, waiting_to_exit
    user_input = entry.get().strip()
    if not user_input:
        return
    insert_chat(user_input, "user")
    entry.delete(0, tk.END)

    if waiting_to_exit:
        if user_input.lower() == "exit":
            insert_chat("Goodbye!  Visit FASHO WOMEN again!", "bot")
            window.destroy()
        else:
            insert_chat("Please type 'exit' to close the application.", "bot")
        return

    if step == 0:
        user_name = user_input
        insert_chat(f'''Hi {user_name}! 😊 What would you like to shop today?\nAvailable categories:
{', '.join(prices.keys())}\nType the category name or say DONE to checkout.''', "bot")
        step = 1
        return

    if step == 1:
        if user_input.lower() == "done":
            if not purchases:
                insert_chat("Nothing found today... visit again next time! 👋", "bot")
                window.destroy()
                messagebox.showinfo("Session Ended","Nothing found today. No worries! Visit again next time.")
            else:
                show_bill()
                show_spending_chart()

                insert_chat("Would you like to exit? Type 'exit' to close the window.", "bot")
                waiting_to_exit = True
            return
        elif user_input.title() in prices:
            selected_category = user_input.title()
            insert_chat(f"Awesome choice! Choose a size/type: {', '.join(prices[selected_category].keys())}", "bot")
            step = 2
        else:
            insert_chat("Oops! Please choose a valid category.", "bot")
        return

    if step == 2:
        if user_input.upper() in prices[selected_category]:
            selected_type = user_input.upper()
            insert_chat("How many would you like to buy?", "bot")
            step = 3
        else:
            insert_chat("Please choose a valid type/size.", "bot")
        return

    if step == 3:
        if user_input.isdigit() and int(user_input) > 0:
            quantity = int(user_input)
            price = prices[selected_category][selected_type]
            total_price = price * quantity
            total += total_price
            purchases.append({
                "Item": selected_category,
                "Size/Type": selected_type,
                "Quantity": quantity,
                "Price": price,
                "Total": total_price
            })
            insert_chat(f"✅ Added {quantity} x {selected_category} ({selected_type}) to your cart. Total so far: Rs.{total}", "bot")
            insert_chat("Want to shop more? Enter another category or type DONE to checkout.", "bot")
            step = 1
        else:
            insert_chat("Please enter a valid quantity (number greater than 0).", "bot")
        return

# Start chat
insert_chat("Welcome to 🛍FASHO WOMEN! What's your name?", "bot")
window.mainloop()

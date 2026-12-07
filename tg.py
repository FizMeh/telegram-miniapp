import random
import telebot
from telebot import types

bot = telebot.TeleBot('8872961140:AAFki8xoZ92y8btVGEESoiTQKSH8mxK0Yk0')

def show_gender(chat_id):
    keyboard = types.InlineKeyboardMarkup()
    btn_men = types.InlineKeyboardButton(text='Мужской', callback_data='men')
    btn_women = types.InlineKeyboardButton(text='Женский', callback_data='women')
    
    keyboard.add(btn_men, btn_women)
    bot.send_message(chat_id, "Для кого подбираем аромат?", reply_markup=keyboard)

def show_catalog(chat_id, gender):
    keyboard = types.InlineKeyboardMarkup()
    
    btn_fresh = types.InlineKeyboardButton(text='Свежий', callback_data=f'fresh_{gender}')
    btn_woody = types.InlineKeyboardButton(text='Древесный', callback_data=f'woody_{gender}')
    btn_citrus = types.InlineKeyboardButton(text='Цитрусовый', callback_data=f'citrus_{gender}')
    
    keyboard.add(btn_fresh, btn_woody, btn_citrus)
    bot.send_message(chat_id, "Выбери направление аромата:", reply_markup=keyboard)
   
@bot.message_handler(content_types=['text'])
def get_text_messages(message):
    
    text = message.text.strip().lower()
    
    if text == "привет":
        bot.send_message(message.from_user.id, "Привет, сейчас я подскажу вам аромат и бренд по вашему предпочтению.")
        show_gender(message.from_user.id)
    else:
    
        bot.send_message(message.from_user.id, "Я тебя не понимаю. Пожалуйста, напиши слово «Привет», чтобы я начал подбор аромата.")

@bot.callback_query_handler(func=lambda call: True)
def callback_worker(call):
    
    if call.data == "men":
        show_catalog(call.message.chat.id, "men")
    elif call.data == "women":
        show_catalog(call.message.chat.id, "women")
        
    
    elif call.data == "fresh_men":
        bot.send_message(call.message.chat.id, "Мужские свежие:\n1. Acqua di Gio (Giorgio Armani)\n2. Light Blue (Dolce & Gabbana)\n3. CK One (Calvin Klein)")
    elif call.data == "fresh_women":
        bot.send_message(call.message.chat.id, "Женские свежие:\n1. Light Blue (Dolce & Gabbana)\n2. Chance Eau Fraiche (Chanel)\n3. Daisy (Marc Jacobs)")
        
    elif call.data == "woody_men":
        bot.send_message(call.message.chat.id, "Мужские древесные:\n1. Sauvage (Dior)\n2. Terre d'Hermès (Hermès)\n3. Oud Wood (Tom Ford)")
    elif call.data == "woody_women":
        bot.send_message(call.message.chat.id, "Женские древесные:\n1. Black Orchid (Tom Ford)\n2. Coco Mademoiselle (Chanel)\n3. Sì (Giorgio Armani)")
        
    elif call.data == "citrus_men":
        bot.send_message(call.message.chat.id, "Мужские цитрусовые:\n1. Eau de Rochas (Rochas)\n2. Colonia (Acqua di Parma)\n3. Eau Sauvage (Dior)")
    elif call.data == "citrus_women":
        bot.send_message(call.message.chat.id, "Женские цитрусовые:\n1. Chance Eau Tendre (Chanel)\n2. Orange Sanguine (Atelier Cologne)\n3. Eau de Rochas (Rochas)")

bot.polling(none_stop=True)

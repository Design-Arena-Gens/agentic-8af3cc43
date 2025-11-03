'use client'

import { useState, useRef, useEffect } from 'react'
import styles from './page.module.css'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const menuItems = {
  burgers: [
    { name: 'Big Mac', price: 5.99 },
    { name: 'Quarter Pounder with Cheese', price: 6.49 },
    { name: 'McChicken', price: 4.99 },
    { name: 'Filet-O-Fish', price: 5.49 },
    { name: 'McDouble', price: 3.99 },
  ],
  sides: [
    { name: 'French Fries (Small)', price: 2.49 },
    { name: 'French Fries (Medium)', price: 2.99 },
    { name: 'French Fries (Large)', price: 3.49 },
    { name: 'Chicken McNuggets (6pc)', price: 4.99 },
    { name: 'Chicken McNuggets (10pc)', price: 6.99 },
  ],
  drinks: [
    { name: 'Coca-Cola (Small)', price: 1.99 },
    { name: 'Coca-Cola (Medium)', price: 2.29 },
    { name: 'Coca-Cola (Large)', price: 2.79 },
    { name: 'McCafé Coffee', price: 2.49 },
    { name: 'Chocolate Shake', price: 3.49 },
  ],
  breakfast: [
    { name: 'Egg McMuffin', price: 4.49 },
    { name: 'Sausage McMuffin', price: 3.99 },
    { name: 'Hash Browns', price: 1.99 },
    { name: 'Hotcakes', price: 4.29 },
  ],
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Welcome to McDonald's! I'm your AI ordering assistant. I can help you browse our menu, place orders, answer questions about our food, and find nearby locations. What can I help you with today?",
    },
  ])
  const [input, setInput] = useState('')
  const [cart, setCart] = useState<Array<{ name: string; price: number; quantity: number }>>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Greetings
    if (lowerMessage.match(/^(hi|hello|hey|good morning|good afternoon|good evening)/)) {
      return "Hello! Welcome to McDonald's! 🍔 How can I help you today? Would you like to see our menu, place an order, or ask about our food?"
    }

    // Menu requests
    if (lowerMessage.includes('menu') || lowerMessage.includes('what do you have') || lowerMessage.includes('show me')) {
      return `Here's our menu:\n\n🍔 BURGERS:\n${menuItems.burgers.map(item => `• ${item.name} - $${item.price.toFixed(2)}`).join('\n')}\n\n🍟 SIDES:\n${menuItems.sides.map(item => `• ${item.name} - $${item.price.toFixed(2)}`).join('\n')}\n\n🥤 DRINKS:\n${menuItems.drinks.map(item => `• ${item.name} - $${item.price.toFixed(2)}`).join('\n')}\n\n🍳 BREAKFAST:\n${menuItems.breakfast.map(item => `• ${item.name} - $${item.price.toFixed(2)}`).join('\n')}\n\nWhat would you like to order?`
    }

    // Order processing
    if (lowerMessage.includes('order') || lowerMessage.includes('want') || lowerMessage.includes('get') || lowerMessage.includes('add')) {
      // Check for specific items
      const allItems = [...menuItems.burgers, ...menuItems.sides, ...menuItems.drinks, ...menuItems.breakfast]
      const foundItem = allItems.find(item =>
        lowerMessage.includes(item.name.toLowerCase()) ||
        (item.name.toLowerCase().includes('big mac') && lowerMessage.includes('big mac')) ||
        (item.name.toLowerCase().includes('fries') && lowerMessage.includes('fries'))
      )

      if (foundItem) {
        const existingItem = cart.find(item => item.name === foundItem.name)
        if (existingItem) {
          existingItem.quantity++
          setCart([...cart])
        } else {
          setCart([...cart, { ...foundItem, quantity: 1 }])
        }
        return `Great choice! I've added ${foundItem.name} to your cart. Anything else you'd like to add?`
      }

      return "Sure! What would you like to order? You can say something like 'I want a Big Mac' or 'Add fries to my order'."
    }

    // Cart/checkout
    if (lowerMessage.includes('cart') || lowerMessage.includes('order total') || lowerMessage.includes('checkout') || lowerMessage.includes('my order')) {
      if (cart.length === 0) {
        return "Your cart is empty. Would you like to see our menu and add some items?"
      }
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      return `🛒 Your Order:\n${cart.map(item => `• ${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}`).join('\n')}\n\nTotal: $${total.toFixed(2)}\n\nWould you like to checkout or add more items?`
    }

    // Nutrition/ingredients
    if (lowerMessage.includes('calories') || lowerMessage.includes('nutrition') || lowerMessage.includes('healthy')) {
      return "I can help with nutrition information! Our menu items vary in calories:\n\n• Big Mac: 563 calories\n• Quarter Pounder: 520 calories\n• McChicken: 400 calories\n• Side Salad: 15 calories\n• Apple Slices: 15 calories\n\nWe also offer healthier options like salads, apple slices, and grilled chicken. Would you like specific nutrition info for any item?"
    }

    // Allergens
    if (lowerMessage.includes('allergen') || lowerMessage.includes('allergic') || lowerMessage.includes('gluten')) {
      return "We take allergies seriously! Common allergens in our food include:\n• Wheat (gluten)\n• Milk\n• Eggs\n• Soy\n\nFor specific allergen information, please let me know which item you're asking about, and I'll help you make a safe choice."
    }

    // Hours/location
    if (lowerMessage.includes('hours') || lowerMessage.includes('open') || lowerMessage.includes('close') || lowerMessage.includes('location') || lowerMessage.includes('near me')) {
      return "Most McDonald's locations are open daily from 6:00 AM to 11:00 PM, with 24-hour locations also available. To find your nearest McDonald's and its specific hours, I recommend checking the McDonald's app or website with your location. Can I help you with anything else?"
    }

    // Deals/promotions
    if (lowerMessage.includes('deal') || lowerMessage.includes('promotion') || lowerMessage.includes('coupon') || lowerMessage.includes('discount')) {
      return "We have great deals available! 🎉\n\n• $1 $2 $3 Dollar Menu\n• Buy One Get One Free on select items (check app)\n• Happy Meal starting at $4.99\n• McCafé Rewards in our app\n\nDownload the McDonald's app for exclusive deals and mobile ordering!"
    }

    // Breakfast
    if (lowerMessage.includes('breakfast') || lowerMessage.includes('morning')) {
      return "Our breakfast menu is available until 10:30 AM! Popular items include:\n\n• Egg McMuffin - $4.49\n• Sausage McMuffin - $3.99\n• Hash Browns - $1.99\n• Hotcakes - $4.29\n• McCafé Coffee - $2.49\n\nWhat would you like to order?"
    }

    // Default response
    return "I'm here to help with your McDonald's order! I can:\n• Show you our menu\n• Take your order\n• Answer questions about nutrition and ingredients\n• Help you find locations\n• Tell you about current deals\n\nWhat would you like to know?"
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])

    const response = getAIResponse(input)
    const assistantMessage: Message = { role: 'assistant', content: response }

    setTimeout(() => {
      setMessages(prev => [...prev, assistantMessage])
    }, 500)

    setInput('')
  }

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.arches}>M</span>
        </div>
        <h1>McDonald&apos;s AI Assistant</h1>
      </div>

      <div className={styles.main}>
        <div className={styles.chatContainer}>
          <div className={styles.messages}>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`${styles.message} ${
                  message.role === 'user' ? styles.userMessage : styles.assistantMessage
                }`}
              >
                <div className={styles.messageContent}>
                  {message.content.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className={styles.inputForm}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className={styles.input}
            />
            <button type="submit" className={styles.sendButton}>
              Send
            </button>
          </form>
        </div>

        {cart.length > 0 && (
          <div className={styles.cart}>
            <h2>🛒 Your Cart</h2>
            <div className={styles.cartItems}>
              {cart.map((item, index) => (
                <div key={index} className={styles.cartItem}>
                  <span>{item.quantity}x {item.name}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className={styles.cartTotal}>
              <strong>Total:</strong>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>
            <button
              className={styles.checkoutButton}
              onClick={() => {
                setMessages(prev => [...prev,
                  { role: 'user', content: 'Ready to checkout' },
                  { role: 'assistant', content: `Perfect! Your order total is $${cartTotal.toFixed(2)}. In a real McDonald's app, you would proceed to payment here. Thanks for your order! 🍔` }
                ])
                setCart([])
              }}
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

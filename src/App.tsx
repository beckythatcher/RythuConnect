import { useState, useRef } from 'react'

type Role = 'farmer' | 'vendor' | 'admin'

type Crop = {
  name: string
  quantity: string
  location: string
  price: string
  image: string
}

const crops: Crop[] = [
  {
    name: 'Fresh Tomatoes',
    quantity: '25 Quintals',
    location: 'Nellore, Andhra Pradesh',
    price: '₹1,800 / Quintal',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700',
  },
  {
    name: 'Fresh Red Chilli',
    quantity: '18 Quintals',
    location: 'Guntur, Andhra Pradesh',
    price: '₹12,000 / Quintal',
    image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=700',
  },
  {
    name: 'Paddy',
    quantity: '40 Quintals',
    location: 'Krishna, Andhra Pradesh',
    price: '₹2,300 / Quintal',
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=700',
  },
  {
    name: 'Cotton',
    quantity: '30 Quintals',
    location: 'Warangal, Telangana',
    price: '₹7,200 / Quintal',
    image: 'https://images.unsplash.com/photo-1595665593673-bf1ad72905c0?w=700',
  },
  {
    name: 'Fresh Maize',
    quantity: '50 Quintals',
    location: 'Davangere, Karnataka',
    price: '₹2,100 / Quintal',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=700',
  },
  {
    name: 'Groundnut',
    quantity: '20 Quintals',
    location: 'Anantapur, Andhra Pradesh',
    price: '₹6,000 / Quintal',
    image: 'https://images.unsplash.com/photo-1567892737950-30c4db37cd89?w=700',
  },
  {
    name: 'Fresh Onion',
    quantity: '35 Quintals',
    location: 'Nashik, Maharashtra',
    price: '₹2,500 / Quintal',
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=700',
  },
  {
    name: 'Wheat',
    quantity: '60 Quintals',
    location: 'Punjab, India',
    price: '₹2,425 / Quintal',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700',
  },
  {
    name: 'Fresh Potatoes',
    quantity: '45 Quintals',
    location: 'Agra, Uttar Pradesh',
    price: '₹1,600 / Quintal',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=700',
  },
  {
    name: 'Fresh Bananas',
    quantity: '100 Quintals',
    location: 'Jalgaon, Maharashtra',
    price: '₹2,000 / Quintal',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700',
  },
]

function App() {
  const [role, setRole] = useState<Role>('farmer')
  const [page, setPage] = useState<'landing' | 'login' | 'dashboard'>('landing')
  const [phone, setPhone] = useState('')
  const [fullName, setFullName] = useState('')
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const ADMIN_EMAIL = 'admin@farmconnect.demo'
  const ADMIN_PASSWORD = 'Farm@2026'
  const [loginError, setLoginError] = useState('')
  const [selectedCrop, setSelectedCrop] = useState('')
  const [offerSent, setOfferSent] = useState(false)
  const [voiceActive, setVoiceActive] = useState(false)
  const [approved, setApproved] = useState(false)

  const [offerPrice, setOfferPrice] = useState('2000')
  const [offerQuantity, setOfferQuantity] = useState('10')

  const [latestOffer, setLatestOffer] = useState({
    vendor: 'Sri Lakshmi Traders',
    crop: 'Tomatoes',
    price: '2000',
    quantity: '10',
    isNew: false,
  })
  const [isListening, setIsListening] = useState(false)
const [voiceText, setVoiceText] = useState('')
const [micError, setMicError] = useState('')
const [assistantReply, setAssistantReply] = useState('')
const [notificationOpen, setNotificationOpen] = useState(false)

const recognitionRef = useRef<any>(null)

const [notifications, setNotifications] = useState<
  {
    id: number
    title: string
    message: string
    time: string
    read: boolean
  }[]
>([])

function speakTelugu(message: string) {
  setAssistantReply(message)
  addNotification('RythuConnect voice assistant', message)

  if (!('speechSynthesis' in window)) {
    setMicError('Speech output is not supported in this browser.')
    return
  }

  window.speechSynthesis.cancel()
  const speech = new SpeechSynthesisUtterance(message)
  speech.lang = 'te-IN'
  speech.rate = 0.9
  speech.pitch = 1
  window.speechSynthesis.speak(speech)
}

function addNotification(title: string, message: string) {
  const newNotification = {
    id: Date.now() + Math.random(),
    title,
    message,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    read: false,
  }
  setNotifications((previous) => [newNotification, ...previous])
}

function answerFarmerQuestion(question: string) {
  const text = question.toLowerCase()
  const asksPrice = ['ధర', 'రేటు', 'మార్కెట్', 'price', 'rate'].some((word) => text.includes(word))
  const asksTomato = ['టమాటా', 'టమోటా', 'టొమాటో', 'tomato', 'tomatoes'].some((word) => text.includes(word))

  if (asksTomato && asksPrice) {
    speakTelugu('మా డెమో మార్కెట్ ధర ప్రకారం టమాటా క్వింటాల్‌కు 1,600 నుండి 2,200 రూపాయల వరకు ఉంది. ఇది నమూనా ధర మాత్రమే, ప్రత్యక్ష మార్కెట్ ధర కాదు.')
  } else {
    speakTelugu('క్షమించండి. మీ ప్రశ్న నాకు అర్థం కాలేదు. టమాటా ధర ఎంత అని అడిగి చూడండి.')
  }
}

function startVoiceRecording() {
  const SpeechRecognition =
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition

  if (!SpeechRecognition) {
    setMicError('Speech recognition is not supported. Please use Google Chrome.')
    return
  }

  if (recognitionRef.current) {
    try { recognitionRef.current.stop() } catch { /* already stopped */ }
  }

  const recognition = new SpeechRecognition()
  recognition.lang = 'te-IN'
  recognition.continuous = false
  recognition.interimResults = true

  recognition.onstart = () => {
    setIsListening(true)
    setMicError('')
    setVoiceText('')
    setAssistantReply('')
  }

  recognition.onresult = (event: any) => {
    let transcript = ''
    for (let i = 0; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript
    }
    setVoiceText(transcript)

    const lastResult = event.results[event.results.length - 1]
    if (lastResult?.isFinal) {
      answerFarmerQuestion(transcript)
    }
  }

  recognition.onerror = (event: any) => {
    setMicError('Microphone error: ' + event.error)
    setIsListening(false)
  }

  recognition.onend = () => {
    setIsListening(false)
  }

  recognitionRef.current = recognition
  try {
    recognition.start()
  } catch {
    setMicError('Could not start microphone. Please try again.')
    setIsListening(false)
  }
}

function stopVoiceRecording() {
  if (recognitionRef.current) {
    try { recognitionRef.current.stop() } catch { /* already stopped */ }
  }
  setIsListening(false)
}

function markAllNotificationsRead() {
  setNotifications((previous) => previous.map((item) => ({ ...item, read: true })))
}

  function switchRole(newRole: Role) {
    setRole(newRole)
    setSelectedCrop('')
    setOfferSent(false)
  }

  function speakOffer() {
    if (!('speechSynthesis' in window)) {
      alert('Voice is not supported in this browser. Please try Chrome.')
      return
    }

    window.speechSynthesis.cancel()

    const voices = window.speechSynthesis.getVoices()
    const teluguVoice = voices.find((voice) =>
      voice.lang.toLowerCase().startsWith('te'),
    )

    const message = teluguVoice
      ? `కొత్త పంట కొనుగోలు ఆఫర్ వచ్చింది. ${latestOffer.crop} పంటకు క్వింటాల్‌కు ${latestOffer.price} రూపాయలు.`
      : `Hello farmer. A new purchase offer has arrived for ${latestOffer.crop}. The vendor is offering rupees ${latestOffer.price} per quintal. Please open RythuConnect and review the offer.`

    const speech = new SpeechSynthesisUtterance(message)
    speech.lang = teluguVoice ? 'te-IN' : 'en-IN'
    speech.rate = 0.85
    speech.volume = 1

    if (teluguVoice) {
      speech.voice = teluguVoice
    }

    window.speechSynthesis.speak(speech)
  }

  function submitOffer() {
    if (!offerPrice || !offerQuantity || Number(offerPrice) <= 0 || Number(offerQuantity) <= 0) {
      alert('Please enter a valid price and quantity.')
      return
    }

    setLatestOffer({
      vendor: 'RythuConnect Vendor',
      crop: selectedCrop,
      price: offerPrice,
      quantity: offerQuantity,
      isNew: true,
    })
    setOfferSent(true)
    addNotification('New crop purchase offer', `A vendor offered ₹${offerPrice} per quintal for ${selectedCrop} (${offerQuantity} quintals).`)
  }

  


if (page === 'landing') {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f3f8ef] text-gray-800">

      {/* HEADER */}
      <header className="relative z-10 flex items-center justify-between bg-white px-5 py-3 shadow-sm md:px-10">
        <div className="flex items-center gap-3">
          <img
            src="public/farmConnect_logo_assest/farmconnect-logo.webp"
            alt="RythuConnect Logo"
            className="h-14 w-14 rounded-full object-contain"
          />
          <div>
            <h1 className="text-xl font-black text-green-900 md:text-2xl">
              RythuConnect
            </h1>
            <p className="text-xs font-semibold text-green-700">
              Direct Connection. Fair Opportunities.
            </p>
          </div>
        </div>

        <button
          onClick={() => setPage('login')}
          className="rounded-xl bg-green-700 px-5 py-3 font-bold text-white hover:bg-green-800"
        >
          Login / Get Started →
        </button>
      </header>

      {/* HERO SECTION */}
      <section className="relative flex min-h-[550px] items-center overflow-hidden bg-green-950 md:min-h-[650px]">

        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2000"
          alt="Beautiful agricultural fields"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-950/60 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 md:px-10">
          <div className="max-w-2xl text-white">

            <span className="rounded-full border border-white/40 bg-white/15 px-4 py-2 text-sm font-bold">
              🌱 A better marketplace for Indian agriculture
            </span>

            <h2 className="mt-7 text-4xl font-black leading-tight md:text-6xl">
              Your harvest.
              <span className="block text-lime-300">
                Your choice.
              </span>
              Better opportunities.
            </h2>

            <p className="mt-5 text-lg leading-8 text-white/90">
              Connect directly with buyers, receive crop offers
              and make better decisions about your harvest.
            </p>

            <button
              onClick={() => setPage('login')}
              className="mt-8 rounded-2xl bg-lime-400 px-8 py-4 text-lg font-black text-green-950 shadow-xl hover:bg-lime-300"
            >
              Get Started →
            </button>

          </div>
        </div>
      </section>

      {/* FARMER AND VENDOR */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-12 md:grid-cols-2 md:px-10">

        <button
          onClick={() => {
            setRole('farmer')
            setLoginError('')
            setPage('login')
          }}
          className="flex items-center gap-5 rounded-3xl border border-green-100 bg-white p-6 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-6xl">
            👨‍🌾
          </div>

          <div>
            <h3 className="text-2xl font-black text-green-900">
              I am a Farmer
            </h3>
            <p className="mt-2 text-gray-600">
              Show your crops, receive offers and choose buyers.
            </p>
            <span className="mt-3 inline-block font-bold text-green-700">
              Continue as Farmer →
            </span>
          </div>
        </button>

        <button
          onClick={() => {
            setRole('vendor')
            setLoginError('')
            setPage('login')
          }}
          className="flex items-center gap-5 rounded-3xl border border-amber-100 bg-white p-6 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-6xl">
            🏪
          </div>

          <div>
            <h3 className="text-2xl font-black text-green-900">
              I am a Vendor
            </h3>
            <p className="mt-2 text-gray-600">
              Discover fresh produce and connect with farmers.
            </p>
            <span className="mt-3 inline-block font-bold text-green-700">
              Continue as Vendor →
            </span>
          </div>
        </button>

      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white px-5 py-14 md:px-10">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-green-700">
              Simple process
            </p>

            <h2 className="mt-3 text-3xl font-black text-green-950 md:text-4xl">
              From your farm to the right buyer
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {[
              {
                icon: '📸',
                title: 'Show your crop',
                description: 'Add a crop photo and share its quantity and location.',
                color: 'bg-green-100'
              },
              {
                icon: '🤝',
                title: 'Receive offers',
                description: 'Vendors can send purchase offers directly to farmers.',
                color: 'bg-blue-100'
              },
              {
                icon: '🚚',
                title: 'Choose and deliver',
                description: 'Review an offer and arrange delivery.',
                color: 'bg-amber-100'
              }
            ].map((item, index) => (
              <div
                key={item.title}
                className="rounded-3xl border bg-[#fbfdf9] p-7 text-center"
              >
                <div className={`mx-auto flex h-24 w-24 items-center justify-center rounded-3xl ${item.color} text-5xl`}>
                  {item.icon}
                </div>

                <p className="mt-5 text-xs font-black uppercase text-green-700">
                  Step {index + 1}
                </p>

                <h3 className="mt-2 text-xl font-extrabold text-green-950">
                  {item.title}
                </h3>

                <p className="mt-2 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CROP PREVIEW */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10">

        <div className="mb-8">
          <p className="font-bold uppercase tracking-widest text-green-700">
            Marketplace preview
          </p>

          <h2 className="mt-2 text-3xl font-black text-green-950">
            Fresh crops. Direct connections.
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

          {crops.slice(0, 4).map((crop) => (
            <button
              key={crop.name}
              onClick={() => {
                setRole('vendor')
                setPage('login')
              }}
              className="overflow-hidden rounded-2xl bg-white text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={crop.image}
                alt={crop.name}
                className="h-36 w-full object-cover md:h-48"
              />

              <div className="p-4">
                <h3 className="font-extrabold text-green-950">
                  {crop.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  📍 {crop.location}
                </p>
              </div>
            </button>
          ))}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-green-950 px-5 py-8 text-center text-green-100">

        <img
          src="/farmConnect_logo_assest/farmconnect-logo.webp"
          alt="RythuConnect Logo"
          className="mx-auto mb-3 h-16 w-16 rounded-full bg-white p-1 object-contain"
        />

        <h3 className="text-xl font-black">
          RythuConnect
        </h3>

        <p className="mt-2 text-sm text-green-200">
          Direct Connection. Fair Opportunities.
        </p>

        <p className="mt-4 text-xs text-green-300">
          Hackathon Demo Prototype
        </p>

      </footer>

    </main>
  )
}




  if (page === 'login') {
    return (
      <main className="min-h-screen bg-[#f2f7ef] px-4 py-6 md:px-8">
        <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl lg:grid-cols-[440px_1fr]">
          {/* LOGIN PANEL */}
          <section className="flex flex-col p-5 sm:p-8">
            <button
              onClick={() => setPage('landing')}
              className="mb-4 w-fit rounded-full px-3 py-2 text-sm font-bold text-green-800 hover:bg-green-50"
            >
              ← Back
            </button>

            <div className="flex items-center justify-center gap-3">
              <img
                src="/FarmConnect_logo_assets/farmconnect-logo.webp"
                alt="RythuConnect logo"
                className="h-16 w-16 rounded-full bg-white object-contain"
              />
              <div>
                <h1 className="text-2xl font-black tracking-tight text-green-900">RythuConnect</h1>
                <p className="text-xs font-semibold text-green-700">Direct Connection. Fair Opportunities.</p>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
                alt="Green agricultural fields"
                className="h-44 w-full object-cover sm:h-52"
              />
            </div>

            <div className="mt-5 text-center">
              <h2 className="text-2xl font-black text-green-950">Welcome to RythuConnect</h2>
              <p className="mt-1 text-sm text-gray-500">Connect, trade and grow together</p>
            </div>

            <form
              className="mt-5 flex flex-1 flex-col"
              onSubmit={(event) => {
                event.preventDefault()
                if (role === 'admin') {
                  if (adminEmail.trim().toLowerCase() !== ADMIN_EMAIL || adminPassword !== ADMIN_PASSWORD) {
                    setLoginError('Invalid administrator email or password.')
                    return
                  }
                  setLoginError('')
                  setPage('dashboard')
                  return
                }
                if (!/^[6-9]\d{9}$/.test(phone)) {
                  setLoginError('Enter a valid 10-digit Indian mobile number.')
                  return
                }
                if (!fullName.trim()) {
                  setLoginError('Please enter your name.')
                  return
                }
                setLoginError('')
                setPage('dashboard')
              }}
            >
              {role === 'admin' ? (
                <>
                  <div className="mb-4 rounded-2xl border border-purple-200 bg-purple-50 p-4 text-center">
                    <span className="text-3xl">🛡️</span>
                    <h3 className="mt-2 font-extrabold text-purple-950">Administrator sign in</h3>
                    <p className="mt-1 text-xs text-purple-800">Restricted access for the single RythuConnect administrator.</p>
                  </div>
                  <label className="mb-2 text-sm font-bold text-gray-800">Administrator email</label>
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(event) => { setAdminEmail(event.target.value); setLoginError('') }}
                    placeholder="Administrator email"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                    required
                  />
                  <label className="mb-2 mt-4 text-sm font-bold text-gray-800">Password</label>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(event) => { setAdminPassword(event.target.value); setLoginError('') }}
                    placeholder="Enter administrator password"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                    required
                  />
                  <button type="button" onClick={() => { setRole('farmer'); setLoginError('') }} className="mt-3 text-left text-sm font-bold text-green-700 hover:underline">← Back to Farmer / Vendor login</button>
                </>
              ) : (
                <>
                  <label className="mb-2 text-sm font-bold text-gray-800">Enter your mobile number</label>
                  <div className="flex overflow-hidden rounded-xl border border-gray-300 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100">
                    <span className="flex items-center bg-gray-100 px-3 text-sm font-bold text-gray-700">🇮🇳 +91</span>
                    <input type="tel" inputMode="numeric" maxLength={10} value={phone} onChange={(event) => { setPhone(event.target.value.replace(/\D/g, '')); setLoginError('') }} placeholder="10-digit mobile number" className="min-w-0 flex-1 px-3 py-3 outline-none" required />
                  </div>
                  <label className="mb-2 mt-4 text-sm font-bold text-gray-800">Enter your name</label>
                  <input type="text" value={fullName} onChange={(event) => { setFullName(event.target.value); setLoginError('') }} placeholder="Your full name" className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100" required />
                  <div className="mb-2 mt-5 flex items-center justify-between">
                    <label className="text-sm font-bold text-gray-800">Choose your role</label>
                    <span className="text-xs text-gray-400">Select one</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {([
                      { value: 'farmer', title: 'FARMER', subtitle: 'Sell crops', icon: '👨‍🌾', active: 'border-green-700 bg-green-50 text-green-900' },
                      { value: 'vendor', title: 'VENDOR', subtitle: 'Buy produce', icon: '🏪', active: 'border-blue-700 bg-blue-50 text-blue-900' },
                    ] as const).map((item) => (
                      <button key={item.value} type="button" onClick={() => { setRole(item.value); setLoginError('') }} className={`rounded-xl border-2 p-4 text-center transition ${role === item.value ? item.active : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'}`}>
                        <span className="block text-4xl">{item.icon}</span>
                        <span className="mt-1 block text-xs font-black">{item.title}</span>
                        <span className="mt-1 block text-xs text-gray-500">{item.subtitle}</span>
                      </button>
                    ))}
                  </div>
                  {role === 'vendor' && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-900">🛡️ Vendor accounts require verification. This prototype uses demo access only.</p>}
                  <button type="button" onClick={() => { setRole('admin'); setLoginError(''); setAdminEmail(''); setAdminPassword('') }} className="mt-5 self-center rounded-lg px-4 py-2 text-xs font-bold text-purple-800 hover:bg-purple-50">Administrator login</button>
                </>
              )}

              {loginError && <p className="mt-3 text-sm font-semibold text-red-600">{loginError}</p>}
              <button type="submit" className={`mt-5 w-full rounded-xl py-3.5 text-base font-extrabold text-white shadow-md transition ${role === 'vendor' ? 'bg-blue-800 hover:bg-blue-900' : role === 'admin' ? 'bg-purple-800 hover:bg-purple-900' : 'bg-green-800 hover:bg-green-900'}`}>
                {role === 'admin' ? 'Secure Admin Sign In' : 'Get Started →'}
              </button>
              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-green-100 bg-green-50 p-3 text-xs font-semibold text-green-900">
                <span className="text-lg">🛡️</span> Secure &amp; verified platform · Demo prototype
              </div>
              <p className="mt-3 text-center text-[10px] leading-4 text-gray-400">Farmer and Vendor login is a demo. Admin access is restricted to one configured demo account. No OTP or real server authentication is connected.</p>
            </form>
          </section>

          {/* VISUAL PANEL */}
          <aside className="relative hidden min-h-full bg-green-950 lg:block">
            <img
              src="public/farmer_login.png"
              alt="Sunlit agricultural fields"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-green-950/10 to-green-950/10" />
            <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-lime-200">RythuConnect</p>
              <h2 className="mt-3 max-w-xl text-5xl font-black leading-tight">
                Strong Farmers.<br />Strong India.
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-8 text-white/90">
                Bringing farmers and trusted buyers closer through direct crop connections.
              </p>
            </div>
          </aside>
        </div>
      </main>
    )
  }

  return (
    <div className={`min-h-screen text-gray-800 ${role === 'vendor' ? 'bg-[#f2f6fc]' : 'bg-[#f6f8f5]'}`}>
      {/* TOP NAVIGATION */}
      <header className={`sticky top-0 z-20 border-b border-gray-200 ${role === 'vendor' ? 'bg-blue-950 text-white' : role === 'admin' ? 'bg-purple-950 text-white' : 'bg-white'}`}>
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <img
  src="public/farmConnect_logo_assest/farmconnect-logo.webp"
  alt="RythuConnect Logo"
  className="h-14 w-14 rounded-full object-contain bg-white"
/>
            <div>
              <h1 className={`text-xl font-extrabold ${role === 'vendor' || role === 'admin' ? 'text-white' : 'text-green-800'}`}>RythuConnect</h1>
              <p className={`text-xs ${role === 'vendor' ? 'text-blue-200' : role === 'admin' ? 'text-purple-200' : 'text-gray-500'}`}>Direct Connection. Fair Opportunities.</p>
            </div>
          </div>


          <div className="flex items-center gap-2">
            <span className="rounded-full bg-amber-100 px-3 py-2 text-xs font-bold text-amber-800">
              DEMO PROTOTYPE
            </span>
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotificationOpen((open) => !open)}
                className={`relative rounded-xl border px-3 py-2 text-xl ${role === 'vendor' || role === 'admin' ? 'border-white/30 text-white hover:bg-white/10' : 'border-gray-200 text-gray-800 hover:bg-gray-50'}`}
                aria-label="Open notifications"
              >
                🔔
                {notifications.filter((item) => !item.read).length > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-black text-white">
                    {notifications.filter((item) => !item.read).length}
                  </span>
                )}
              </button>
              {notificationOpen && (
                <div className="absolute right-0 top-14 z-50 w-[min(90vw,380px)] rounded-2xl border border-gray-200 bg-white p-4 text-gray-900 shadow-2xl">
                  <div className="flex items-center justify-between gap-2">
                    <div><h3 className="font-black">Notifications</h3><p className="text-xs text-gray-500">RythuConnect activity · Demo</p></div>
                    <button onClick={markAllNotificationsRead} className="text-xs font-bold text-green-800">Mark all read</button>
                  </div>
                  <div className="mt-3 max-h-64 space-y-2 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500">No notifications yet. Try a demo event below.</p>
                    ) : notifications.map((item) => (
                      <button key={item.id} onClick={() => setNotifications((previous) => previous.map((n) => n.id === item.id ? { ...n, read: true } : n))} className={`block w-full rounded-xl p-3 text-left ${item.read ? 'bg-gray-50' : 'bg-green-50'}`}>
                        <div className="flex items-start justify-between gap-2"><span className="text-sm font-bold">{item.title}</span>{!item.read && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-green-600" />}</div>
                        <p className="mt-1 text-xs text-gray-600">{item.message}</p>
                        <p className="mt-2 text-[10px] text-gray-400">{item.time}</p>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 border-t pt-3">
                    <p className="mb-2 text-xs font-bold text-gray-600">Try demo notifications</p>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={() => addNotification('Order update', 'Your crop order has been accepted.')} className="rounded-lg bg-blue-50 px-2 py-2 text-xs font-bold text-blue-800">📦 Order</button>
                      <button onClick={() => addNotification('Payment update', 'A demo payment has been marked as received.')} className="rounded-lg bg-emerald-50 px-2 py-2 text-xs font-bold text-emerald-800">💰 Payment</button>
                      <button onClick={() => addNotification('Delivery update', 'Your crop delivery is now on the way.')} className="rounded-lg bg-amber-50 px-2 py-2 text-xs font-bold text-amber-800">🚚 Delivery</button>
                      <button onClick={() => addNotification('Offer update', 'A farmer has received a new purchase offer.')} className="rounded-lg bg-green-50 px-2 py-2 text-xs font-bold text-green-800">🤝 Offer</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={() => { setPage('landing'); setPhone(''); setFullName(''); setAdminEmail(''); setAdminPassword(''); setRole('farmer'); setSelectedCrop(''); setNotificationOpen(false) }}
              className="rounded-xl border px-3 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">
        {/* FARMER DASHBOARD */}
        {role === 'farmer' && (
          <section className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-[1fr_180px]">
              <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-4 shadow-sm">
                <img src="https://images.unsplash.com/photo-1594708767771-a7502209ff51?w=240" alt="Farmer profile" className="h-20 w-20 rounded-full border-4 border-green-100 object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-green-700">FARMER DASHBOARD</p>
                  <h2 className="mt-1 text-xl font-black text-gray-900">నమస్కారం {fullName || 'రైతు గారు'}! 👋</h2>
                  <p className="mt-1 text-sm text-gray-500">Anantapur, Andhra Pradesh</p>
                 <button
  onClick={isListening ? stopVoiceRecording : startVoiceRecording}
  className={`mt-3 rounded-xl px-4 py-3 font-bold text-white ${isListening ? 'bg-red-700 hover:bg-red-800' : 'bg-green-800 hover:bg-green-900'}`}
>
  {isListening ? '⏹ ఆపండి / Stop Listening' : '🎤 మాట్లాడండి / Ask in Telugu'}
</button>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-green-100 bg-gradient-to-br from-sky-50 to-amber-50 p-5">
                <div><p className="text-sm font-bold text-gray-600">Today</p><p className="mt-1 text-3xl font-black text-gray-900">28°C</p><p className="text-sm text-gray-600">Sunny</p></div>
                <span className="text-5xl">☀️</span>
              </div>
            </div>
          {voiceText && (
  <div className="rounded-xl border border-green-200 bg-green-50 p-4">
    <p className="font-bold text-green-900">🎤 మీ మాటలు (Your words)</p>
    <p className="mt-2 text-gray-800">{voiceText}</p>
  </div>
)}

{assistantReply && (
  <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
    <p className="font-bold text-blue-900">🔊 RythuConnect Assistant</p>
    <p className="mt-2 text-gray-800">{assistantReply}</p>
    <button onClick={() => speakTelugu(assistantReply)} className="mt-3 rounded-lg bg-blue-800 px-4 py-2 font-bold text-white">🔊 వినండి మళ్ళీ</button>
  </div>
)}

{micError && (
  <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
    {micError}
  </div>
)}


            <div className="grid gap-4 sm:grid-cols-2">
              <button onClick={() => setSelectedCrop('upload')} className="flex min-h-32 items-center gap-4 rounded-2xl border border-green-100 bg-green-50 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-green-800 text-4xl text-white">🎙️</span>
                <span><span className="block text-lg font-black text-green-950">మాట్లాడి పంట చేర్చండి</span><span className="mt-1 block text-sm font-semibold text-green-800">Add produce with voice</span><span className="mt-1 block text-xs text-gray-500">Tap to start a voice-based demo</span></span>
              </button>
              <button onClick={() => setSelectedCrop('upload')} className="flex min-h-32 items-center gap-4 rounded-2xl border border-green-100 bg-green-50 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-green-800 text-4xl text-white">📷</span>
                <span><span className="block text-lg font-black text-green-950">ఫోటోతో పంట చేర్చండి</span><span className="mt-1 block text-sm font-semibold text-green-800">Add produce with photo</span><span className="mt-1 block text-xs text-gray-500">Choose a crop photo from your device</span></span>
              </button>
            </div>

            {selectedCrop === 'upload' && (
              <div className="rounded-2xl border-2 border-dashed border-green-300 bg-white p-5">
                <div className="flex items-center justify-between gap-3"><h3 className="text-lg font-black text-green-950">📸 Add your crop</h3><button onClick={() => setSelectedCrop('')} className="rounded-full bg-gray-100 px-3 py-1 text-sm font-bold text-gray-600">Close ✕</button></div>
                <label className="mt-4 flex cursor-pointer flex-col items-center rounded-xl bg-green-50 p-8 text-center"><span className="text-5xl">🌾</span><span className="mt-3 font-bold text-green-900">Tap here to select a crop photo</span><span className="mt-1 text-xs text-gray-500">Image selection demo; listing is not uploaded to a server.</span><input type="file" accept="image/*" className="mt-4 max-w-full text-sm" /></label>
              </div>
            )}

            {latestOffer.isNew && (
              <div className="rounded-2xl border-2 border-green-300 bg-green-50 p-5 shadow-sm">
                <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-3xl">🔔</span><div className="min-w-0 flex-1"><h3 className="font-black text-green-950">కొత్త ఆఫర్ వచ్చింది!</h3><p className="text-sm text-green-800">{latestOffer.vendor} · {latestOffer.crop}</p></div><span className="rounded-full bg-green-200 px-3 py-1 text-xs font-black text-green-900">NEW</span></div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4"><div><p className="text-2xl font-black text-green-900">₹{latestOffer.price} <span className="text-sm font-semibold">/ Quintal</span></p><p className="text-sm text-gray-500">Quantity: {latestOffer.quantity} Quintals</p></div><button onClick={speakOffer} className="rounded-xl bg-green-800 px-5 py-3 font-bold text-white hover:bg-green-900">🔊 వినండి / Listen</button></div>
                <p className="mt-2 text-xs text-green-800">Demo offer notification. Tap Listen to hear it; Telugu voice availability depends on your browser.</p>
              </div>
            )}

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between"><div><h3 className="text-xl font-black text-gray-900">నా పంటలు <span className="text-base font-bold text-gray-500">(My Products)</span></h3><p className="mt-1 text-xs text-gray-500">Your current crop listings · Sample data</p></div><button onClick={() => setSelectedCrop('crops')} className="text-sm font-bold text-blue-800">View All</button></div>
              <div className="space-y-3">
                {[
                  { name: 'వేరుశనగ (Groundnut)', qty: '20 Quintals', price: '₹6,800', image: crops[5].image, status: 'Active' },
                  { name: 'టమాటా (Tomato)', qty: '10 Quintals', price: '₹1,900', image: crops[0].image, status: 'Active' },
                  { name: 'ఎర్రమిరప (Red Chilli)', qty: '5 Quintals', price: '₹12,000', image: crops[1].image, status: 'Active' },
                ].map((crop) => <div key={crop.name} className="flex items-center gap-3 rounded-xl border border-gray-100 p-3"><img src={crop.image} alt={crop.name} className="h-20 w-20 shrink-0 rounded-xl object-cover" /><div className="min-w-0 flex-1"><h4 className="font-extrabold text-gray-900">{crop.name}</h4><p className="mt-1 text-xs text-gray-500">{crop.qty}</p><p className="mt-1 font-black text-gray-900">{crop.price} <span className="text-xs font-medium text-gray-500">/ Quintal</span></p></div><span className="rounded-lg bg-green-100 px-3 py-2 text-xs font-bold text-green-800">{crop.status}</span></div>)}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between"><div><h3 className="text-xl font-black text-gray-900">ఆఫర్లు <span className="text-base font-bold text-gray-500">(Offers Received)</span></h3><p className="mt-1 text-xs text-gray-500">Buyers interested in your crops</p></div><button onClick={() => setSelectedCrop('offers')} className="text-sm font-bold text-blue-800">View All</button></div>
              <div className="space-y-3">
                {[
                  { vendor: 'Sri Balaji Traders', place: 'Guntakal, AP', crop: 'Groundnut · 20 Quintals', price: '₹7,100' },
                  { vendor: 'Green Valley Agro', place: 'Vijayawada, AP', crop: 'Paddy · 15 Quintals', price: '₹2,450' },
                ].map((offer) => <div key={offer.vendor} className="flex flex-wrap items-center gap-3 rounded-xl bg-green-50 p-3"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl">🏪</div><div className="min-w-0 flex-1"><p className="font-extrabold text-gray-900">{offer.vendor}</p><p className="text-xs text-gray-500">{offer.place} · {offer.crop}</p></div><div className="text-right"><p className="text-lg font-black text-red-700">{offer.price}</p><p className="text-[11px] text-gray-500">per quintal</p></div><button onClick={() => setSelectedCrop('offers')} className="rounded-lg bg-green-800 px-3 py-2 text-xs font-bold text-white">View Offer</button></div>)}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between"><div><h3 className="text-xl font-black text-gray-900">మార్కెట్ ధరలు <span className="text-base font-bold text-gray-500">(Market Prices)</span></h3><p className="mt-1 text-xs text-gray-500">Anantapur · Illustrative demo prices</p></div><span className="text-xs font-bold text-blue-800">Today</span></div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { name: 'Groundnut', telugu: 'వేరుశనగ', price: '₹6,500 – ₹7,500', image: crops[5].image },
                  { name: 'Tomato', telugu: 'టమాటా', price: '₹1,600 – ₹2,200', image: crops[0].image },
                  { name: 'Red Chilli', telugu: 'ఎర్రమిరప', price: '₹11,000 – ₹13,500', image: crops[1].image },
                ].map((item) => <div key={item.name} className="overflow-hidden rounded-xl border border-gray-100"><img src={item.image} alt={item.name} className="h-24 w-full object-cover" /><div className="p-3"><p className="text-sm font-black text-green-900">{item.telugu}</p><p className="text-xs text-gray-500">{item.name}</p><p className="mt-2 text-sm font-black text-gray-900">{item.price}</p><p className="text-[10px] text-gray-500">per Quintal · demo estimate</p></div></div>)}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-green-950 p-6 text-white md:p-8"><div className="relative z-10 max-w-xl"><p className="text-xs font-black uppercase tracking-[0.2em] text-lime-300">RythuConnect</p><h3 className="mt-2 text-2xl font-black md:text-3xl">బలమైన రైతు - బలమైన దేశం</h3><p className="mt-1 text-sm text-green-100">Strong Farmers, Strong India</p></div><div className="absolute -right-4 -top-8 text-[130px] opacity-20">🚜</div></div>

            {/* DELIVERY SAMPLES */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-black text-gray-900">🚚 డెలివరీ వివరాలు (Delivery Updates)</h3>
                  <p className="mt-1 text-xs text-gray-500">Track sample crop deliveries · Demo data</p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800">2 Sample Deliveries</span>
              </div>

              <div className="space-y-4">
                {[
                  {
                    crop: 'Tomatoes',
                    quantity: '10 Quintals',
                    buyer: 'Sri Balaji Traders',
                    route: 'Anantapur → Guntakal',
                    vehicle: 'AP 02 AB 1234',
                    status: 'On the way',
                    progress: 'w-2/3',
                    tone: 'bg-blue-100 text-blue-800',
                    steps: ['Order confirmed', 'Picked up', 'On the way', 'Delivered'],
                    current: 2,
                  },
                  {
                    crop: 'Groundnut',
                    quantity: '20 Quintals',
                    buyer: 'Green Valley Agro',
                    route: 'Anantapur → Vijayawada',
                    vehicle: 'AP 04 CD 5678',
                    status: 'Preparing pickup',
                    progress: 'w-1/3',
                    tone: 'bg-amber-100 text-amber-800',
                    steps: ['Order confirmed', 'Picked up', 'On the way', 'Delivered'],
                    current: 1,
                  },
                ].map((delivery) => (
                  <article key={delivery.crop} className="rounded-xl border border-gray-100 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className="font-black text-gray-900">{delivery.crop} · {delivery.quantity}</h4>
                        <p className="mt-1 text-sm text-gray-600">Buyer: {delivery.buyer}</p>
                        <p className="mt-1 text-xs text-gray-500">📍 {delivery.route}</p>
                        <p className="mt-1 text-xs text-gray-500">🚛 Vehicle: {delivery.vehicle}</p>
                      </div>
                      <span className={`rounded-full px-3 py-2 text-xs font-bold ${delivery.tone}`}>{delivery.status}</span>
                    </div>
                    <div className="mt-5">
                      <div className="mb-2 flex justify-between text-[11px] font-semibold text-gray-500">
                        <span>Delivery progress</span><span>{delivery.current} of 4 steps</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div className={`h-full rounded-full bg-green-600 ${delivery.progress}`} />
                      </div>
                      <div className="mt-3 grid grid-cols-4 gap-1">
                        {delivery.steps.map((step, index) => (
                          <div key={step} className="text-center">
                            <div className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full text-xs font-black ${index < delivery.current ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                              {index < delivery.current ? '✓' : index + 1}
                            </div>
                            <p className="mt-1 text-[10px] leading-tight text-gray-500">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-[11px] text-gray-400">Illustrative delivery records only. Vehicle details and tracking statuses are not live.</p>
            </div>
          </section>
        )}

        {/* VENDOR DASHBOARD */}
        {role === 'vendor' && (
          <section id="vendor-home" className="space-y-6 pb-24">
            <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-blue-800 to-blue-700 p-6 text-white shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200" alt="Vendor profile" className="h-16 w-16 rounded-full border-2 border-white/70 object-cover" />
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-blue-200">Verified vendor · Demo account</p>
                    <h2 className="mt-1 text-2xl font-black">Welcome, Ravi Traders! 👋</h2>
                    <p className="mt-1 text-sm text-blue-100">Guntakal, Andhra Pradesh</p>
                  </div>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm">
                  <span className="mr-2">🛡️</span> Verification status: <strong>Demo verified</strong>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { icon: '🌾', number: '28', label: 'Active Listings' },
                { icon: '🤝', number: '12', label: 'My Offers' },
                { icon: '📦', number: '8', label: 'Orders' },
                { icon: '₹', number: '2,35,000', label: 'Total Spent' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between"><span className="text-2xl">{stat.icon}</span><span className="text-2xl font-black text-blue-950">{stat.number}</span></div>
                  <p className="mt-2 text-sm font-semibold text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>

            <div id="vendor-browse" className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-blue-700">Marketplace</p>
                <h3 className="mt-1 text-2xl font-black text-gray-950">Available Produce 🌱</h3>
                <p className="mt-1 text-sm text-gray-500">Browse crops listed by farmers and send a purchase offer.</p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800">Sample listings · Andhra Pradesh & India</span>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {crops.slice(0, 6).map((crop, index) => {
                const farmers = ['Ramu', 'Anjaneyulu', 'Prasad', 'Mallesh', 'Suresh', 'Lakshmi'];
                const places = ['Kadiri, Anantapur', 'Garlandinne, Anantapur', 'Rayadurg, Anantapur', 'Pamidi, Anantapur', 'Nellore, Andhra Pradesh', 'Guntur, Andhra Pradesh'];
                return (
                  <article key={crop.name} className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row">
                    <img src={crop.image} alt={crop.name} className="h-44 w-full rounded-xl object-cover sm:h-36 sm:w-36" />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h4 className="text-lg font-black text-gray-950">{crop.name}</h4>
                          <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-bold text-green-800">Available</span>
                        </div>
                        <p className="mt-1 text-sm text-gray-600">Farmer: {farmers[index]}</p>
                        <p className="mt-1 text-xs text-gray-500">📍 {places[index]}</p>
                        <p className="mt-1 text-xs text-gray-500">Quantity: {crop.quantity}</p>
                        <p className="mt-2 text-lg font-black text-blue-900">{crop.price}</p>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedCrop(crop.name)
                          setOfferSent(false)
                          setOfferPrice('2000')
                          setOfferQuantity('10')
                        }}
                        className="mt-3 w-full rounded-xl bg-blue-800 px-4 py-3 text-sm font-black text-white transition hover:bg-blue-950 sm:w-auto"
                      >
                        Make an offer →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {selectedCrop && (
              <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div><p className="text-xs font-black uppercase tracking-widest text-blue-700">Purchase request</p><h3 className="mt-1 text-xl font-black text-gray-950">Make an offer for {selectedCrop}</h3></div>
                  <button onClick={() => setSelectedCrop('')} className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-bold text-gray-600">Close ✕</button>
                </div>
                {offerSent ? (
                  <div className="mt-5 rounded-xl bg-green-50 p-5 font-bold text-green-800">✓ Demo offer submitted! The farmer can review the offer in the Farmer dashboard.</div>
                ) : (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-bold text-gray-700">Your offer per quintal (₹)<input type="number" min="1" value={offerPrice} onChange={(event) => setOfferPrice(event.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-blue-600" placeholder="Enter price" /></label>
                    <label className="text-sm font-bold text-gray-700">Required quantity (quintals)<input type="number" min="1" value={offerQuantity} onChange={(event) => setOfferQuantity(event.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-blue-600" placeholder="Enter quantity" /></label>
                    <div className="flex flex-wrap gap-3 sm:col-span-2"><button onClick={submitOffer} className="rounded-xl bg-blue-800 px-6 py-3 font-black text-white hover:bg-blue-950">Submit demo offer</button><button onClick={() => setSelectedCrop('')} className="rounded-xl border px-5 py-3 font-bold text-gray-600">Cancel</button></div>
                  </div>
                )}
              </div>
            )}

            <div id="vendor-offers" className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-xl font-black text-gray-950">My Offers</h3><p className="mt-1 text-sm text-gray-500">Track the purchase offers you have sent.</p></div><span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800">4 sample offers</span></div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <thead><tr className="border-b bg-gray-50 text-xs uppercase tracking-wide text-gray-500"><th className="p-3">Produce</th><th className="p-3">Farmer</th><th className="p-3">Quantity</th><th className="p-3">My offer</th><th className="p-3">Status</th></tr></thead>
                  <tbody>
                    {[
                      ['Groundnut', 'Ramu', '20 Quintals', '₹7,100', 'Pending'],
                      ['Tomatoes', 'Anjaneyulu', '10 Quintals', '₹2,000', 'Pending'],
                      ['Red Chilli', 'Prasad', '5 Quintals', '₹12,800', 'Accepted'],
                      ['Onion', 'Mallesh', '15 Quintals', '₹2,300', 'Pending'],
                    ].map((row) => <tr key={row[0]} className="border-b last:border-0"><td className="p-3 font-bold text-gray-900">{row[0]}</td><td className="p-3">{row[1]}</td><td className="p-3">{row[2]}</td><td className="p-3 font-bold">{row[3]}</td><td className="p-3"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${row[4] === 'Accepted' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>{row[4]}</span></td></tr>)}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[11px] text-gray-400">Offer history is illustrative demo data. No real purchase contract is created.</p>
            </div>

            <div id="vendor-orders" className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div><h3 className="text-xl font-black text-gray-950">My Orders</h3><p className="mt-1 text-sm text-gray-500">Recent purchase orders · Demo records</p></div>
                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800">8 orders</span>
              </div>
              <div className="space-y-3">
                {[
                  ['Groundnut', 'Ramu', '20 Quintals', '₹1,42,000', 'Preparing pickup'],
                  ['Red Chilli', 'Prasad', '5 Quintals', '₹64,000', 'Confirmed'],
                ].map((order) => (
                  <div key={order[0]} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50/70 p-4">
                    <div><p className="font-extrabold text-gray-900">{order[0]} · {order[1]}</p><p className="mt-1 text-xs text-gray-500">{order[2]} · {order[3]}</p></div>
                    <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-blue-800">{order[4]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div id="vendor-payments" className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="text-xl font-black text-gray-950">Payments</h3>
              <p className="mt-1 text-sm text-gray-500">Payment overview · Sample demonstration data</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-blue-50 p-4"><p className="text-xs font-semibold text-gray-500">Total spent</p><p className="mt-1 text-xl font-black text-blue-950">₹2,35,000</p></div>
                <div className="rounded-xl bg-amber-50 p-4"><p className="text-xs font-semibold text-gray-500">Pending payments</p><p className="mt-1 text-xl font-black text-amber-800">₹18,500</p></div>
                <div className="rounded-xl bg-green-50 p-4"><p className="text-xs font-semibold text-gray-500">Completed payments</p><p className="mt-1 text-xl font-black text-green-800">₹2,16,500</p></div>
              </div>
              <p className="mt-3 text-[11px] text-gray-400">No real payments are processed by this prototype.</p>
            </div>

            <div id="vendor-profile" className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="text-xl font-black text-gray-950">Vendor Profile</h3>
              <div className="mt-4 flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200" alt="Vendor profile" className="h-14 w-14 rounded-full object-cover" />
                <div><p className="font-extrabold text-gray-900">Ravi Traders</p><p className="text-sm text-gray-500">Guntakal, Andhra Pradesh</p><span className="mt-1 inline-block rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-800">Demo verified</span></div>
              </div>
            </div>

            <nav aria-label="Vendor navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-blue-900/20 bg-blue-950 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 text-white shadow-[0_-8px_24px_rgba(15,23,42,0.18)]">
              <div className="mx-auto grid max-w-5xl grid-cols-6 gap-1">
                {[
                  { label: 'Dashboard', icon: '⌂', target: 'vendor-home' },
                  { label: 'Browse', icon: '⌕', target: 'vendor-browse' },
                  { label: 'Offers', icon: '◇', target: 'vendor-offers' },
                  { label: 'Orders', icon: '▣', target: 'vendor-orders' },
                  { label: 'Payments', icon: '▤', target: 'vendor-payments' },
                  { label: 'Profile', icon: '♙', target: 'vendor-profile' },
                ].map((item) => (
                  <button key={item.label} onClick={() => document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[10px] font-bold text-blue-50 transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-amber-300 sm:text-xs">
                    <span className="text-xl leading-none">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </nav>
          </section>
        )}

        {/* ADMIN DASHBOARD - single administrator only */}
        {role === 'admin' && (
          <section className="space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-bold tracking-widest text-purple-700">ADMINISTRATION</p>
                <h2 className="mt-2 text-3xl font-extrabold text-purple-950">Admin Dashboard 🛡️</h2>
                <p className="mt-1 text-gray-500">Monitor RythuConnect users, listings and marketplace activity.</p>
              </div>
              <span className="rounded-full bg-purple-100 px-4 py-2 text-xs font-bold text-purple-900">SINGLE ADMIN ACCOUNT</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ['👨‍🌾', 'Farmers', '1,248', 'Registered farmers'],
                ['🏪', 'Vendors', '326', 'Verified vendors'],
                ['🌾', 'Active Listings', '2,156', 'Crop listings'],
                ['₹', 'Total Transactions', '18,75,000', 'Demo transaction value'],
              ].map(([icon, label, value, note]) => (
                <article key={label} className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between"><span className="text-2xl">{icon}</span><span className="h-2.5 w-2.5 rounded-full bg-purple-500" /></div>
                  <p className="mt-4 text-2xl font-black text-purple-950">{value}</p>
                  <p className="font-bold text-gray-800">{label}</p>
                  <p className="mt-1 text-xs text-gray-400">{note}</p>
                </article>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <article className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between"><h3 className="text-xl font-extrabold text-purple-950">User Management</h3><span className="text-xs font-bold text-purple-700">View all</span></div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-green-50 p-4"><p className="text-sm text-gray-600">Farmers</p><p className="mt-1 text-2xl font-black">1,102</p><span className="text-xs font-bold text-green-700">Verified</span></div>
                  <div className="rounded-2xl bg-blue-50 p-4"><p className="text-sm text-gray-600">Vendors</p><p className="mt-1 text-2xl font-black">298</p><span className="text-xs font-bold text-blue-700">Verified</span></div>
                  <div className="rounded-2xl bg-amber-50 p-4"><p className="text-sm text-gray-600">Pending checks</p><p className="mt-1 text-2xl font-black">174</p><span className="text-xs font-bold text-amber-700">Pending</span></div>
                </div>
                <h3 className="mb-4 mt-7 text-lg font-extrabold text-purple-950">Vendor Verification Requests</h3>
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4">
                  <div><p className="font-bold">Sri Lakshmi Agro Traders</p><p className="mt-1 text-sm text-gray-500">Guntur, Andhra Pradesh</p><span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${approved ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>{approved ? 'Demo approved' : 'Pending verification'}</span></div>
                  <button onClick={() => { const next = !approved; setApproved(next); addNotification(next ? 'Vendor approved' : 'Vendor approval changed', next ? 'Sri Lakshmi Agro Traders was approved in the demo.' : 'The demo vendor approval was changed.') }} className="rounded-xl bg-purple-800 px-5 py-3 font-bold text-white hover:bg-purple-900">{approved ? '✓ Approved (Demo)' : 'Approve vendor'}</button>
                </div>
              </article>

              <article className="rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="mb-5 text-xl font-extrabold text-purple-950">Marketplace Analytics</h3>
                <div className="grid grid-cols-2 gap-3"><div className="rounded-xl bg-purple-50 p-4"><p className="text-xs text-gray-500">Total Orders</p><p className="mt-1 text-2xl font-black text-purple-950">843</p></div><div className="rounded-xl bg-indigo-50 p-4"><p className="text-xs text-gray-500">Pending Reports</p><p className="mt-1 text-2xl font-black text-indigo-950">12</p></div></div>
                <div className="mt-6 flex h-44 items-end justify-around gap-3 rounded-xl bg-gray-50 p-4">
                  {[48, 78, 58, 90, 66, 82, 72].map((height, index) => <div key={index} className="flex h-full flex-1 items-end"><div className="w-full rounded-t-lg bg-purple-700" style={{ height: `${height}%` }} /></div>)}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-gray-400"><span>16 Dec</span><span>18 Dec</span><span>20 Dec</span><span>22 Dec</span></div>
                <h3 className="mb-3 mt-7 text-lg font-extrabold text-purple-950">Generate Reports</h3>
                <p className="text-sm text-gray-500">Report generation is a visual demo in this prototype.</p>
                <button onClick={() => alert('Demo report generated. Connect a backend to download real reports.')} className="mt-4 w-full rounded-xl bg-purple-800 py-3 font-bold text-white hover:bg-purple-900">Generate Demo Report</button>
              </article>
            </div>

            <article className="overflow-hidden rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-xl font-extrabold text-purple-950">Recent Crop Listings</h3>
              <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-purple-50 text-purple-950"><tr><th className="p-3">Produce</th><th className="p-3">Farmer</th><th className="p-3">Location</th><th className="p-3">Quantity</th><th className="p-3">Price</th><th className="p-3">Status</th></tr></thead><tbody className="divide-y">{[['Groundnut','Ramu','Kadiri','20 Q','₹6,800'],['Tomato','Anjaneyulu','Garladinne','10 Q','₹1,900'],['Red Chilli','Prasad','Rayadurg','5 Q','₹12,000'],['Onion','Mallesh','Pamidi','15 Q','₹2,100']].map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell} className="p-3">{cell}</td>)}<td className="p-3"><span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">Active</span></td></tr>)}</tbody></table></div>
              <p className="mt-4 text-xs text-gray-400">All dashboard figures and records are sample hackathon data. Vendor approval is simulated.</p>
            </article>
          </section>
        )}
      </main>

      <footer className="py-8 text-center text-xs text-gray-400">
        RythuConnect · Direct Connection. Fair Opportunities. · Hackathon Demo
      </footer>
    </div>
  )
}
export default App

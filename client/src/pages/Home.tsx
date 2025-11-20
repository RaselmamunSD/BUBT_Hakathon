import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Apple, Carrot, Leaf, TrendingDown, Users, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-32 h-32 bg-green-300 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-40 right-20 w-40 h-40 bg-emerald-300 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-teal-300 rounded-full blur-3xl animate-pulse delay-2000"></div>
            <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-green-200 rounded-full blur-3xl animate-pulse delay-3000"></div>
          </div>
          
          {/* Floating icons */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Apple className="absolute top-20 left-10 w-16 h-16 text-green-400 opacity-20 animate-bounce delay-500" style={{ animationDuration: '3s' }} />
            <Carrot className="absolute top-40 right-20 w-14 h-14 text-orange-400 opacity-20 animate-bounce delay-1000" style={{ animationDuration: '4s' }} />
            <Leaf className="absolute bottom-32 left-20 w-12 h-12 text-emerald-400 opacity-20 animate-bounce delay-1500" style={{ animationDuration: '3.5s' }} />
            <Apple className="absolute bottom-20 right-10 w-10 h-10 text-green-500 opacity-20 animate-bounce delay-2000" style={{ animationDuration: '4.5s' }} />
            <Carrot className="absolute top-1/2 left-1/4 w-8 h-8 text-orange-500 opacity-20 animate-bounce delay-500" style={{ animationDuration: '5s' }} />
            <Leaf className="absolute top-1/3 right-1/4 w-14 h-14 text-emerald-500 opacity-20 animate-bounce delay-2500" style={{ animationDuration: '3.8s' }} />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Track Your Food.{' '}
            <span className="text-green-600">Reduce Waste.</span>{' '}
            <span className="text-emerald-600">Eat Smarter.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            Manage your household inventory, log daily consumption, and get tips for sustainable eating.
            Join hundreds of households making a difference.
          </p>

          {/* Key Benefits */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 text-sm sm:text-base">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="font-medium text-gray-700">Reduce Food Waste</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="font-medium text-gray-700">Track Consumption</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="font-medium text-gray-700">Manage Inventory</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="font-medium text-gray-700">Sustainable Tips</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to="/register">
              <Button 
                size="lg" 
                className="w-full sm:w-auto text-lg px-8 py-6 bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto text-lg px-8 py-6 border-2 border-gray-300 hover:border-green-600 hover:bg-green-50 transition-all duration-300"
              >
                Login
              </Button>
            </Link>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-green-600" />
              <span className="text-sm sm:text-base">Trusted by hundreds of households</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-emerald-600" />
              <span className="text-sm sm:text-base">Reduce waste by up to 30%</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Everything You Need to Manage Your Food
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Apple className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Smart Inventory</h3>
              <p className="text-gray-600">Track your food items with expiration dates and get alerts before they expire.</p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Carrot className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Daily Logging</h3>
              <p className="text-gray-600">Log your daily food consumption and track your eating patterns over time.</p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sustainability Tips</h3>
              <p className="text-gray-600">Access expert tips and resources to reduce waste and eat more sustainably.</p>
            </div>

            {/* Feature 4 */}
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingDown className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Waste Reduction</h3>
              <p className="text-gray-600">Get insights on how to minimize food waste and save money on groceries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-16">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100">
                <img src="/Rasel.jpeg" alt="MD Rasel Mamun" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">MD Rasel Mamun</h3>
              <p className="text-sm font-medium text-gray-600 mb-4">Full Stack Developer</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                I'm a student currently studying Computer Science and Engineering at Bangladesh University of Business and Technology. I really enjoy learning data structures and algorithms. And I love doing Competitive Programming. I'm also interested in exploring core Object Oriented Programming concepts.
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100">
                <img src="/Suvo.jpeg" alt="Shuvo Chakma" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Shuvo Chakma</h3>
              <p className="text-sm font-medium text-gray-600 mb-4">AI/ML Developer</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                A highly motivated and hardworking individual, who is seeking an apprenticeship in the IT industry to build upon a keen scientific interest and start a career as an IT Expert and a critical problem solver. The eventual career goal is to become a fully-qualified and experienced AI Engineer.
              </p>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100">
                <img src="/Nandon.jpeg" alt="Nandan Chakraborty" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Nandan Chakraborty</h3>
              <p className="text-sm font-medium text-gray-600 mb-4">Frontend Developer</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                I am a dedicated and energetic software developer with a diverse skill set. My expertise covers a range of areas, including  mobile app and web development. In the realm of web development, I've successfully executed projects using Next.js, React.js, and JavaScript.
              </p>
            </div>

            {/* Team Member 4 */}
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100">
                <img src="/Thaiyabul.jpeg" alt="Md.Thaiabul Alam" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Md.Thaiabul Alam</h3>
              <p className="text-sm font-medium text-gray-600 mb-4">UI/UX Designer</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                Dedicated to building simple and effective digital products. My core focus is achieving clarity and usability in every design, ensuring seamless interactions from concept to completion. I thrive on solving real-world user problems through minimalist design principles.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


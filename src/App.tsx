import './App.css'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronRight, CheckCircle2, Zap, Shield, Users, ArrowRight } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">AccordianPro</div>
          <div className="flex gap-6">
            <a href="#features" className="hover:text-blue-200 transition">Features</a>
            <a href="#faq" className="hover:text-blue-200 transition">FAQ</a>
            <a href="#pricing" className="hover:text-blue-200 transition">Pricing</a>
            <Button variant="secondary" size="sm">Get Started</Button>
          </div>
        </nav>
        
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Organize Everything with Elegant Accordions
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            The most powerful accordion component library for modern web applications. 
            Build beautiful, accessible, and performant interfaces.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Start Free Trial <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent text-white border-white hover:bg-white hover:text-blue-600">
              View Demo
            </Button>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose AccordianPro?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to create stunning accordion interfaces
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="border-2 hover:shadow-lg transition">
            <CardHeader>
              <Zap className="w-12 h-12 text-blue-600 mb-4" />
              <CardTitle>Lightning Fast</CardTitle>
              <CardDescription>
                Optimized performance with smooth animations and instant interactions
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition">
            <CardHeader>
              <Shield className="w-12 h-12 text-blue-600 mb-4" />
              <CardTitle>Fully Accessible</CardTitle>
              <CardDescription>
                WCAG 2.1 compliant with keyboard navigation and screen reader support
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition">
            <CardHeader>
              <Users className="w-12 h-12 text-blue-600 mb-4" />
              <CardTitle>Easy Integration</CardTitle>
              <CardDescription>
                Drop-in components that work with any React project in minutes
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Interactive Accordion Demo */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">See It In Action</h3>
          <Card className="p-6">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold">
                  What makes AccordianPro different?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700">
                  AccordianPro combines beautiful design with powerful functionality. Our components are built 
                  with accessibility in mind, ensuring everyone can use your application. Plus, we offer 
                  extensive customization options to match your brand perfectly.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold">
                  How easy is it to integrate?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700">
                  Integration is incredibly simple! Just install our package via npm, import the components 
                  you need, and start using them immediately. No complex configuration required. We provide 
                  comprehensive documentation and examples to get you started in minutes.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">
                  Can I customize the appearance?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700">
                  Absolutely! AccordianPro is built with Tailwind CSS, making customization effortless. 
                  You can override any style, adjust colors, spacing, animations, and more. Our components 
                  are designed to be flexible while maintaining consistency.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-semibold">
                  What about browser support?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700">
                  We support all modern browsers including Chrome, Firefox, Safari, and Edge. Our components 
                  are tested across different devices and screen sizes to ensure a consistent experience 
                  for all your users.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-lg font-semibold">
                  Is there customer support available?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700">
                  Yes! We offer comprehensive support including detailed documentation, video tutorials, 
                  community forums, and direct email support for premium users. Our team is committed to 
                  helping you succeed with AccordianPro.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">Perfect For Any Use Case</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-600" />
                  FAQ Sections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Create comprehensive FAQ pages that help users find answers quickly without 
                  overwhelming them with information.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-600" />
                  Product Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Showcase product features in an organized, scannable format that encourages 
                  exploration and engagement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-600" />
                  Documentation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Build intuitive documentation that makes it easy for developers to find the 
                  information they need.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-600" />
                  Settings Panels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Organize complex settings and preferences in a clean, manageable interface 
                  that doesn't overwhelm users.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">Simple, Transparent Pricing</h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Starter</CardTitle>
              <div className="text-3xl font-bold mt-4">$0<span className="text-lg text-gray-600">/month</span></div>
              <CardDescription>Perfect for personal projects</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>Basic accordion components</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>Community support</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>MIT License</span>
                </li>
              </ul>
              <Button className="w-full mt-6" variant="outline">Get Started</Button>
            </CardContent>
          </Card>

          <Card className="border-4 border-blue-600 shadow-xl scale-105">
            <CardHeader>
              <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm w-fit mb-2">Most Popular</div>
              <CardTitle>Professional</CardTitle>
              <div className="text-3xl font-bold mt-4">$29<span className="text-lg text-gray-600">/month</span></div>
              <CardDescription>For professional developers</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>All Starter features</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>Advanced customization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>Priority support</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>Premium templates</span>
                </li>
              </ul>
              <Button className="w-full mt-6">Start Free Trial</Button>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle>Enterprise</CardTitle>
              <div className="text-3xl font-bold mt-4">Custom</div>
              <CardDescription>For large organizations</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>All Professional features</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>Dedicated support</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>Custom development</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span>SLA guarantee</span>
                </li>
              </ul>
              <Button className="w-full mt-6" variant="outline">Contact Sales</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join thousands of developers who are building better interfaces with AccordianPro
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8">
            Start Your Free Trial <ChevronRight className="ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">AccordianPro</h3>
              <p className="text-sm">Building better interfaces, one accordion at a time.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">License</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2025 AccordianPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

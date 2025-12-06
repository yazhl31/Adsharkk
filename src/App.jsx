import React from "react";
import MarketingImage from "./assets/man.png";
import MetaLogo from "./assets/meta.png";
import TikTokLogo from "./assets/tiktok.jpg";
import AmazonLogo from "./assets/amazon.jpg";
import ShopifyLogo from "./assets/shopify.png";
import GoogleLogo from "./assets/google.png";


export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* NAVBAR */}
      <header className="w-full bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <h1 className="text-2xl font-bold text-gray-900">AdShark</h1>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
  <a href="#features" className="hover:text-violet-600">Features</a>
  <a href="#problem" className="hover:text-violet-600">Problem</a>
  <a href="#solution" className="hover:text-violet-600">Solutions</a>
  <a href="#setup" className="hover:text-violet-600">Setup</a>
  <a href="#audience" className="hover:text-violet-600">Audience</a>
  <a href="#testimonials" className="hover:text-violet-600">Testimonials</a>
</nav>


            <div className="flex items-center gap-4">
              <button className="hidden md:block text-gray-700 hover:text-violet-600">
                Login
              </button>
              <button className="px-4 py-2 bg-violet-600 text-white rounded-lg font-medium hover:bg-violet-700 transition">
                Book Demo
              </button>
              <div className="md:hidden">
                
              </div>
            </div>
          </div>
        </div>
      </header>
      <main>
       <section className="bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
   
    <div className="flex justify-center">
      <div className="w-full md:w-10/12 lg:w-8/12">
 
        <div className="inline-flex items-center bg-violet-100 text-violet-700 font-semibold px-3 py-1.5 rounded-lg mb-6 mx-auto md:mx-0">
          ★ Smarter spend. Better returns
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight text-center md:text-left">
          Unlock Clarity on <br className="hidden md:block" />
          Every Ad Dollar
        </h2>
        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto md:mx-0 text-center md:text-left">
          AdShark is your single source of truth for marketing attribution.
          Cut through channel noise and drive efficient growth.
        </p>

        <div className="mt-6 w-full max-w-lg mx-auto md:mx-0">
          <form className="flex items-stretch bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 outline-none text-gray-700"
              aria-label="email"
            />
            <button
              type="submit"
              className="px-5 py-3 bg-violet-600 text-white font-medium hover:bg-violet-700 transition"
            >
              Book demo
            </button>
          </form>
        </div>

    
        <div className="mt-8 flex flex-wrap justify-center md:justify-start items-center gap-4">
          <img src={GoogleLogo} alt="Google" className="h-6 opacity-80" />
          <img src={TikTokLogo} alt="TikTok" className="h-6 opacity-80" />
          <img src={AmazonLogo} alt="Amazon" className="h-6 opacity-80" />
          <img src={ShopifyLogo} alt="Shopify" className="h-6 opacity-80" />
          <img src={MetaLogo} alt="Meta" className="h-6 opacity-80" />
        </div>

      </div>
    </div>
  </div>
</section>


        {/* PROBLEM SECTION */}
        <section className="bg-white" id="problem">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6">
                <div className="inline-flex items-center bg-violet-100 text-violet-700 font-semibold px-3 py-1.5 rounded-lg mb-4">
                  ★ Smarter spend. Better returns
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  The Attribution Problem <br /> Nobody Solved Well
                </h3>

                <p className="mt-4 text-gray-600 text-lg">
                  iOS 14.5 shattered tracking. Cookies are dying. Platform dashboards lie.
                  Meanwhile, you're stuck making million-dollar decisions with broken data.
                </p>

                <ul className="mt-6 space-y-3 text-gray-700 list-inside">
                  <li className="flex items-start gap-3">
                    <span className="text-violet-600 text-xl">✦</span>
                    <span>Hacked-together spreadsheets that break every month</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-violet-600 text-xl">✦</span>
                    <span>Trusting inflated platform dashboards that don't match</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-violet-600 text-xl">✦</span>
                    <span>Vanity tools with pretty charts but no actionable direction</span>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-6 flex justify-center">
                <img
                  src={MarketingImage}
                  alt="Marketing dashboard"
                  className="w-full max-w-md object-cover rounded-xl shadow-sm"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SOLUTIONS  */}
        <section className="bg-white" id="solution">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <div className="inline-flex items-center bg-violet-100 text-violet-700 font-semibold px-3 py-1.5 rounded-lg">
                ★ Our Solutions
              </div>

              <h3 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">
                A Clearer Picture = Better Decisions
              </h3>

              <p className="mt-3 text-gray-600">We don't just show numbers. We guide action.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 bg-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
                <div className="text-violet-600 text-4xl">🎯</div>
                <h4 className="mt-4 text-xl font-semibold text-gray-900">Unified Attribution Models</h4>
                <p className="mt-2 text-gray-600">See the complete customer journey across all touchpoints with advanced modeling that actually works.</p>
              </div>

              <div className="p-6 bg-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
                <div className="text-violet-600 text-4xl">🔍</div>
                <h4 className="mt-4 text-xl font-semibold text-gray-900">First-Party, Transparent Data</h4>
                <p className="mt-2 text-gray-600">Your data, your pixel. No black boxes or mysterious algorithms hiding what matters.</p>
              </div>

              <div className="p-6 bg-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
                <div className="text-violet-600 text-4xl">📊</div>
                <h4 className="mt-4 text-xl font-semibold text-gray-900">Easy-to-Read Dashboards</h4>
                <p className="mt-2 text-gray-600">Actionable insights in seconds, not hours. Built for marketers who need to move fast and scale smart.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CORE FEATURES */}
        <section className="bg-white" id="features">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <div className="inline-flex items-center bg-violet-100 text-violet-700 font-semibold px-3 py-1.5 rounded-lg">
                ★ core Features
              </div>

              <h3 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">
                Everything You Need to Measure <br /> what Matters
              </h3>

              <p className="mt-3 text-gray-600">Trusted by growth leaders who demand real results, not just pretty reports</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-gray-50 rounded-2xl shadow-sm text-center">
                <div className="text-4xl mb-4">⭐</div>
                <h4 className="text-xl font-semibold">Multi-Touch Attribution</h4>
                <p className="mt-2 text-gray-600">Track every interaction from first click to final purchase across all channels.</p>
              </div>

              <div className="p-8 bg-gray-50 rounded-2xl shadow-sm text-center">
                <div className="text-4xl mb-4">📊</div>
                <h4 className="text-xl font-semibold">Channel-Agnostic ROAS</h4>
                <p className="mt-2 text-gray-600">See true return on ad spend without platform bias or inflated metrics.</p>
              </div>

              <div className="p-8 bg-gray-50 rounded-2xl shadow-sm text-center">
                <div className="text-4xl mb-4">🔒</div>
                <h4 className="text-xl font-semibold">First-Party Pixel</h4>
                <p className="mt-2 text-gray-600">Accurate, privacy-safe tracking that works beyond iOS restrictions.</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-gray-50 rounded-2xl shadow-sm text-center">
                <div className="text-4xl mb-4">🎨</div>
                <h4 className="text-xl font-semibold">Creative-Level Insights</h4>
                <p className="mt-2 text-gray-600">Identify winning creatives that drive profitable growth.</p>
              </div>
              <div className="p-8 bg-gray-50 rounded-2xl shadow-sm text-center">
                <div className="text-4xl mb-4">📈</div>
                <h4 className="text-xl font-semibold">Profitability Metrics</h4>
                <p className="mt-2 text-gray-600">Track CAC, AOV, LTV, and margins in real time to optimize for profit.</p>
              </div>
            </div>
          </div>
        </section>

        {/* TARGET AUDIENCE */}
        <section className="bg-white" id="audience">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <div className="inline-flex items-center bg-violet-100 text-violet-700 font-semibold px-3 py-1.5 rounded-lg">
                ★ Target Audience
              </div>

              <h3 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">Built for Performance-Obsessed Teams</h3>
              <p className="mt-3 text-gray-600">Trusted by growth leaders who demand real results, not just pretty reports.</p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 items-center">
              
              <div className="hidden sm:block"></div>

              <div className="flex justify-center">
                <div className="text-center">
                  <div className="text-3xl">🏢</div>
                  <h4 className="mt-2 font-semibold">DTC Brands ($100k+/mo)</h4>
                  <p className="text-sm text-gray-600 mt-1">Scale profitably with confidence in your attribution data.</p>
                </div>
              </div>

             
              <div className="hidden sm:block"></div>

             
              <div className="flex justify-center">
                <div className="text-center">
                  <div className="text-3xl">👑</div>
                  <h4 className="mt-2 font-semibold">Founders & CMOs</h4>
                  <p className="text-sm text-gray-600 mt-1">Get the clear picture you need to allocate budget confidently.</p>
                </div>
              </div>

            
              <div className="flex justify-center">
                <div className="flex flex-col items-center justify-center">
                  <div className="py-4 px-6 bg-white rounded-md shadow text-sm font-semibold">AdShark</div>
                </div>
              </div>

             
              <div className="flex justify-center">
                <div className="text-center">
                  <div className="text-3xl">📊</div>
                  <h4 className="mt-2 font-semibold">Performance Marketers</h4>
                  <p className="text-sm text-gray-600 mt-1">Make data-driven optimizations that actually move the needle.</p>
                </div>
              </div>

              
              <div className="hidden sm:block"></div>

             
              <div className="flex justify-center">
                <div className="text-center">
                  <div className="text-3xl">🎯</div>
                  <h4 className="mt-2 font-semibold">Agencies</h4>
                  <p className="text-sm text-gray-600 mt-1">Deliver transparent reporting and prove ROI to your clients.</p>
                </div>
              </div>

              
              <div className="hidden sm:block"></div>
            </div>
          </div>
        </section>

        {/* SETUP */}
        <section className="bg-white" id="setup">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <div className="inline-flex items-center bg-violet-100 text-violet-700 font-semibold px-3 py-1.5 rounded-lg mb-4">
                  ★ Setup Simplicity
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Setup That Doesn’t Suck</h3>
                <p className="mt-4 text-gray-600">Trusted by growth leaders who demand real results, not just pretty reports.</p>
              </div>

              <div>
                <div className="relative pl-6">
                  {/* dotted vertical line */}
                  <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-transparent">
                    <div className="w-0.5 h-full bg-transparent border-l-2 border-dotted border-gray-300"></div>
                  </div>

                  <div className="flex items-start gap-4 mb-8">
                    <div className="w-10 h-10 bg-violet-600 text-white flex items-center justify-center rounded-md shrink-0">1</div>
                    <div>
                      <h4 className="text-lg font-semibold">Connect Platforms</h4>
                      <p className="text-gray-600">Easily link Meta, Google, Shopify, TikTok, and more to centralize your data.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 mb-8">
                    <div className="w-10 h-10 bg-white border border-gray-200 text-gray-800 flex items-center justify-center rounded-md shrink-0">2</div>
                    <div>
                      <h4 className="text-lg font-semibold">Install Pixel</h4>
                      <p className="text-gray-600">Install tracking instantly with one click—no developer required.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white border border-gray-200 text-gray-800 flex items-center justify-center rounded-md shrink-0">3</div>
                    <div>
                      <h4 className="text-lg font-semibold">Get Insights</h4>
                      <p className="text-gray-600">Get unified reports across all platforms with instant clarity.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="bg-white" id="testimonials">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <div className="inline-flex items-center bg-violet-100 text-violet-700 font-semibold px-3 py-1.5 rounded-lg">
                ★ Testimonials
              </div>
              <h3 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">What Our Clients Say</h3>
              <p className="mt-3 text-gray-600">Trusted by growth leaders who demand real results, not just pretty reports</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-white rounded-2xl shadow">
                <img src={MetaLogo} alt="Meta" className="w-20 h-12 object-contain mb-4" />
                <p className="text-gray-700 mb-6">"Replaced 5 different attribution tools with just AdShark. Finally have a single source of truth for our $2M+ monthly ad spend"</p>
                <div className="flex items-center gap-3">
                  <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="user" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="text-gray-900 font-semibold text-sm">Mike Johnson</div>
                    <div className="text-gray-500 text-xs">CMO, RetailBrand</div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white rounded-2xl shadow">
                <img src={TikTokLogo} alt="TikTok" className="w-24 h-10 object-contain mb-4" />
                <p className="text-gray-700 mb-6">"We cut wasted spend by 25% and focused only on winning campaigns. AdShark's clarity gave us the confidence to scale."</p>
                <div className="flex items-center gap-3">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="user" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="text-gray-900 font-semibold text-sm">James Patel</div>
                    <div className="text-gray-500 text-xs">Digital Marketing Manager</div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white rounded-2xl shadow">
                <img src={AmazonLogo} alt="Amazon" className="w-24 h-10 object-contain mb-4" />
                <p className="text-gray-700 mb-6">"Accurate tracking and insightful reporting—helped boost our sales efficiently."</p>
                <div className="flex items-center gap-3">
                  <img src="https://randomuser.me/api/portraits/men/70.jpg" alt="user" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="text-gray-900 font-semibold text-sm">Michael Adams</div>
                    <div className="text-gray-500 text-xs">E-commerce Analyst, Amazon</div>
                  </div>
                </div>
              </div>
            </div>

            {/* extra cards row */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow">
                <div className="w-20 h-12 mb-4">
                  <img src={ShopifyLogo} alt="Shopify" className="w-full h-full object-contain" />
                </div>
                <p className="text-gray-700">Shopify helped boost our e-commerce conversions by 40%. The UI and customization experience is seamless.</p>
                <div className="flex items-center gap-3 mt-4">
                  <img src="https://i.pravatar.cc/100?img=8" alt="user" className="w-10 h-10 rounded-full" />
                  <div>
                    <div className="font-semibold text-gray-900">Priya Sharma</div>
                    <div className="text-sm text-gray-500">Performance Marketing Lead</div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow">
                <div className="w-20 h-12 mb-4">
                  <img src={GoogleLogo} alt="Google" className="w-full h-full object-contain" />
                </div>
                <p className="text-gray-700">Google’s tools streamlined our internal workflows and improved our analytics insights dramatically.</p>
                <div className="flex items-center gap-3 mt-4">
                  <img src="https://i.pravatar.cc/100?img=12" alt="user" className="w-10 h-10 rounded-full" />
                  <div>
                    <div className="font-semibold text-gray-900">Rohit Verma</div>
                    <div className="text-sm text-gray-500">Demand Generation Director</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER CTA + FOOTER */}
        <footer className="bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="relative">
              <p className="text-sm text-gray-500 mb-2">Next Step</p>
              <h3 className="text-3xl sm:text-4xl font-semibold text-gray-900">Ready to Grow Smarter?</h3>
              <p className="mt-3 text-gray-600">AdShark gives you the clarity to scale profitably.</p>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600">Start Free Trial</button>
                <button className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800">Book Demo</button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-5 gap-8">
              <div className="md:col-span-1">
                <h4 className="font-semibold text-gray-900">AdShark</h4>
                <p className="text-gray-600 mt-2 text-sm">AdShark empowers businesses to grow with smarter marketing insights and seamless integrations.</p>

                <div className="mt-4">
                  <div className="relative w-full max-w-xs">
                    <input type="email" placeholder="Enter your email" className="p-2 pr-28 border rounded-lg text-sm w-full" />
                    <button className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-indigo-500 text-white rounded-md text-xs">Book Demo</button>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-semibold text-gray-900 mb-3">Products</h5>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>Features</li>
                  <li>Pricing</li>
                  <li>API</li>
                  <li>Integrations</li>
                </ul>
              </div>

              <div>
                <h5 className="font-semibold text-gray-900 mb-3">Quick Links</h5>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>About</li>
                  <li>Pricing</li>
                  <li>FAQ</li>
                  <li>Support</li>
                </ul>
              </div>

              <div>
                <h5 className="font-semibold text-gray-900 mb-3">Legal</h5>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                  <li>Cookie Policy</li>
                </ul>
              </div>

              <div>
                <h5 className="font-semibold text-gray-900 mb-3">Contact</h5>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>📧 support@adshark.io</li>
                  <li>📞 +12365478941</li>
                </ul>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
              <p>© 2025 AdShark. All rights reserved.</p>
              <div className="flex items-center gap-4 mt-4 md:mt-0">
                <span aria-hidden className="text-xl">🎵</span>
                <span aria-hidden className="text-xl">🐦</span>
                <span aria-hidden className="text-xl">🔗</span>
                <span aria-hidden className="text-xl">📸</span>
                <span aria-hidden className="text-xl">📘</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
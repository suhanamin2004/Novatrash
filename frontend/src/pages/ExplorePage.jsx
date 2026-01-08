import React,{useEffect} from "react";
import { Link, useLocation } from "react-router-dom";
import "./css/explore.css";

export default function ExplorePage() {

   const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [hash]);

   window.addEventListener('scroll',reveal);
        function reveal(){
            var reveals=document.querySelectorAll('.reveal')
            for(var i=0;i<reveals.length;i++){
                var innerHeight=window.innerHeight;
                var topv=reveals[i].getBoundingClientRect().top;
                var ve=150;
                if(topv<innerHeight-ve){
                    reveals[i].classList.add('active');
                }
                else{
                    reveals[i].classList.remove('active');
                }
            }
        }
  return (
    <div className="explore-wrapper">

      {/* HERO SECTION */}
      <section className="hero-large" id="section-0">
        <h1>EcoBin – Smarter Waste. Cleaner Cities.</h1>
        <p className="hero-sub">
          AI • IoT • Automation • Sustainability • Circular Economy
        </p>
      </section>

      <h2 className="section-heading reveal"> Waste Segregation Awareness</h2>

      {/* Slide 1 */}
      <section className="slide-full reveal" id="section-1">
        <img
          src="https://images.unsplash.com/photo-1604187351574-c75ca79f5807?auto=format&fit=crop&w=1350&q=80"
          alt="Wet organic waste"
        />
        <div className="slide-text">
          <h3>Wet Waste – Organic & Biodegradable</h3>
          <p>
            Organic waste forms nearly <b>60% of total household waste</b>. When segregated
            properly, it transforms into valuable compost and biogas rather than causing
            methane emissions in landfills. Fruits, vegetables, leftover food, tea powder,
            eggshells, and garden leaves fall under this category.
            <br /><br />
            Proper disposal ensures lower pollution, reduced landfill load, and supports
            sustainable farming by converting waste into eco-friendly fertilizers.
          </p>
        </div>
      </section>

      {/* Slide 2 */}
      <section className="slide-full even" id="section-2">
        <img
          src="https://english.shanghai.gov.cn/cmsres/0e/.../4867e27db114901c8a1bdc364abc49b7.png"
          alt="Dry recyclables"
        />
        <div className="slide-text">
          <h3>Dry Waste – Recyclable Materials</h3>
          <p>
            Dry waste includes paper, cardboard, plastics, glass, and metals. These items
            retain high recycling value if kept clean and dry. Recycling reduces the need for
            raw materials, saves energy during manufacturing, and significantly lowers carbon footprint.
            <br /><br />
            Segregating dry items helps communities build a strong circular economy by
            ensuring materials are reused instead of ending up in landfills.
          </p>
        </div>
      </section>

      {/* Slide 3 */}
      <section className="slide-full" id="section-3">
        <img
          src="https://images.unsplash.com/photo-1578357078586-0d35c5f1c3c8?auto=format&fit=crop&w=1350&q=80"
          alt="Landfill pollution"
        />
        <div className="slide-text">
          <h3>The Harmful Impact of Mixed Waste</h3>
          <p>
            When wet and dry waste get mixed, both become contaminated. Organic waste emits
            methane—the second most harmful greenhouse gas—while recyclables lose their
            value and cannot be processed.
            <br /><br />
            Mixed waste is responsible for water pollution, soil damage, toxic leachate,
            and massive landfill accumulation. Segregation at the source is the simplest
            way to eliminate these long-term environmental hazards.
          </p>
        </div>
      </section>

      <h2 className="section-heading reveal">Smart Bin Works</h2>

      {/* Slide 4 */}
      <section className="slide-full even reveal" id="section-4">
        <img
          src="https://images.unsplash.com/photo-1517430816045-df4b7de11d41?auto=format&fit=crop&w=1350&q=80"
          alt="AI waste recognition"
        />
        <div className="slide-text">
          <h3>AI-Powered Waste Recognition</h3>
          <p>
            The smart bin uses a high-accuracy AI model trained on thousands of waste images.
            Users simply present any item in front of the camera, and the system identifies
            its category—wet, dry, recyclable, hazardous, etc.
            <br /><br />
            This helps eliminate human error and ensures proper segregation
            even in public spaces, industries, colleges, and offices.
          </p>
        </div>
      </section>

      {/* Slide 5 */}
      <section className="slide-full" id="section-5">
        <img
          src="https://images.unsplash.com/photo-1624984775374-f8b9e68a70b2?auto=format&fit=crop&w=1350&q=80"
          alt="Smart lid"
        />
        <div className="slide-text">
          <h3>Automatic Lid Opening (ESP32 Controlled)</h3>
          <p>
            Once categorized, the smart bin automatically opens the correct lid using
            servo-motor driven flaps controlled by an ESP32 microcontroller.
            <br /><br />
            This touch-free mechanism ensures hygiene, prevents cross-contamination, and
            improves user convenience—ideal for public environments, hospitals, and
            institutions.
          </p>
        </div>
      </section>

      {/* Slide 6 */}
      <section className="slide-full even" id="section-6">
        <img
          src="https://images.unsplash.com/photo-1581092580490-bc8dc2f2e1f1?auto=format&fit=crop&w=1350&q=80"
          alt="Ultrasonic sensor"
        />
        <div className="slide-text">
          <h3>Real-Time Fill Level Monitoring</h3>
          <p>
            Ultrasonic sensors measure bin fill levels in real time. As the bin fills,
            the system updates the backend dashboard and alerts waste collection staff.
            <br /><br />
            This ensures optimized collection routes, reduces overflowing bins, and lowers
            manpower costs. Smart cities worldwide rely on this model for efficiency.
          </p>
        </div>
      </section>

      <h2 className="section-heading reveal">Waste to Renewable Energy</h2>

      {/* Slide 7 */}
      <section className="slide-full reveal" id="section-7">
        <img
          src="https://images.unsplash.com/photo-1581092915352-b5052e66aa20?auto=format&fit=crop&w=1350&q=80"
          alt="Waste collection"
        />
        <div className="slide-text">
          <h3>Smart Collection & Transportation</h3>
          <p>
            Once the bin reaches capacity, collection partners receive automated
            notifications. Cleanly segregated waste drastically reduces sorting time and
            enhances recycling efficiency.
            <br /><br />
            This intelligence-driven approach cuts fuel usage, prevents overflow, and keeps
            urban areas cleaner and healthier.
          </p>
        </div>
      </section>

      {/* Slide 8 */}
      <section className="slide-full even" id="section-8">
        <img
          src="https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?auto=format&fit=crop&w=1350&q=80"
          alt="Anaerobic digestion"
        />
        <div className="slide-text">
          <h3>Anaerobic Digestion – Turning Waste Into Energy</h3>
          <p>
            Organic waste is transferred into oxygen-free digesters where microbes break it
            down naturally. This process produces methane-rich biogas and nutrient-dense
            slurry used as organic manure.
            <br /><br />
            Biogas plants play a critical role in renewable energy, helping cities convert
            daily waste into fuel and power.
          </p>
        </div>
      </section>

      {/* Slide 9 */}
      <section className="slide-full" id="section-9">
        <img
          src="https://images.unsplash.com/photo-1581092160607-4a148c00cd92?auto=format&fit=crop&w=1350&q=80"
          alt="Renewable energy"
        />
        <div className="slide-text">
          <h3>Clean Energy Output & Environmental Benefits</h3>
          <p>
            The biogas generated can be purified and used for cooking, electricity
            generation, or upgraded into Bio-CNG fuel. Every kilogram of food waste can
            generate renewable energy while reducing landfill pressure.
            <br /><br />
            EcoBin contributes to a greener planet by connecting waste management with
            sustainable energy production.
          </p>
        </div>
      </section>
    </div>
  );
}

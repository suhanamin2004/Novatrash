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
        <h1>NovaTrash – Smarter Waste. Cleaner Cities.</h1>
        <p className="hero-sub">
          AI Vision • Smart Bins • Automated Sorting • Sustainable Recycling
        </p>
      </section>

      <h2 className="section-heading reveal"> Waste Segregation Awareness</h2>

      {/* Slide 1 */}
      <section className="slide-full reveal" id="section-1">
        <img
          src="paper.jpeg"
          alt="Wet organic waste"
        />
        <div className="slide-text">
          <h3>Paper Waste – Recyclable Paper Materials</h3>
    <p>
      Paper waste includes items such as newspapers, notebooks, office papers,
      cardboard boxes, paper bags, magazines, and packaging cartons. Users should
      place clean and dry paper items in front of the smart bin for accurate detection.
      <br /><br />
      When the AI model identifies paper waste, the corresponding paper bin
      automatically opens, allowing proper disposal. This ensures paper remains
      uncontaminated and ready for recycling without manual sorting.
    </p>
        </div>
      </section>

      {/* Slide 2 */}
      <section className="slide-full even" id="section-2">
        <img
          src="plastic.jpeg"
          alt="Dry recyclables"
        />
        <div className="slide-text">
          <h3>Plastic Waste – Recyclable Plastic Items</h3>
    <p>
      Plastic waste includes water bottles, food containers, plastic wrappers,
      carry bags, detergent bottles, and packaging materials. Users should present
      single plastic items to the camera for proper recognition.
      <br /><br />
      Upon identifying plastic waste, the smart bin opens the plastic compartment
      automatically. This separation helps recycling facilities process plastics
      efficiently and reduces environmental pollution caused by plastic dumping.
    </p>
        </div>
      </section>

      {/* Slide 3 */}
      <section className="slide-full" id="section-3">
        <img
          src="mixed.jpeg"
          alt="Landfill pollution"
        />
        <div className="slide-text">
          <h3>Mixed or Unsupported Waste Detection</h3>
    <p>
      If the user presents mixed waste, non-recyclable items, or materials other
      than paper or plastic, the system does not open any bin. This includes
      food waste, metal objects, cloth, electronic waste, or a combination of
      paper and plastic together.
      <br /><br />
      By keeping the bins closed, NovaTrash prevents contamination and encourages
      users to segregate waste correctly before disposal, ensuring only valid
      recyclable items are accepted.
    </p>
        </div>
      </section>

      <h2 className="section-heading reveal">Smart Bin Works</h2>

      {/* Slide 4 */}
      <section className="slide-full even reveal" id="section-4">
        <img
          src="cam.jpeg"
          alt="AI waste recognition"
        />
        <div className="slide-text">
          <h3>AI-Powered Waste Recognition</h3>
          <p>
            The smart bin uses a high-accuracy AI model trained on thousands of waste images.
            Users simply present any item in front of the camera, and the system identifies
            its category— Plastic or Other Waste etc.
            <br /><br />
            This helps eliminate human error and ensures proper plastic segregation
            even in public spaces, industries, colleges, and offices.
          </p>
        </div>
      </section>

      {/* Slide 5 */}
      <section className="slide-full" id="section-5">
        <img
          src="lid.jpeg"
          alt="Smart lid"
        />
        <div className="slide-text">
          <h3>Automatic Lid Opening </h3>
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
          src="status.jpeg"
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

      <h2 className="section-heading reveal">Recycling Management</h2>

      {/* Slide 7 */}
      <section className="slide-full reveal" id="section-7">
        <img
          src="r2.jpeg"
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
          src="r1.jpeg"
          alt="Anaerobic digestion"
        />
        <div className="slide-text">
          <h3>Clean Energy Output & Environmental Benefits</h3>
          <p>
            NovaTrash ensures that segregated recyclable waste is delivered in a clean
    and uncontaminated form to authorized recycling companies. Materials such as
    plastics, paper, cardboard, glass, and metals retain their full recycling
    value when properly separated at the source.
    <br /><br />
    This streamlined output reduces manual sorting efforts, lowers processing
    costs for recycling plants, and increases material recovery rates. By
    enabling direct collaboration with recycling companies, NovaTrash supports
    a sustainable recycling ecosystem and promotes a circular economy.
          </p>
        </div>
      </section>

      {/* Slide 9 */}

      <section className="slide-full" id="section-9">
        <img
          src="app.png"
          alt="Waste collection"
        />
        <div className="slide-text">
          <h3>How to Partner with NovaTrash</h3>
<p>
 1. Organizations can initiate the partnership process by submitting an
   application - <a href="/recycle/register">here</a>.<br/><br/>


  2. The NovaTrash team reviews and verifies the application before approval.<br/><br/>

  3. After approval, secure login credentials are issued to the partner
  organization.<br/><br/>

  4. Approved partners can then access the dashboard to monitor smart bins
  and manage waste collection operations.
</p>

 
        </div>
      </section>
      
    </div>
  );
}

from pathlib import Path

path = Path(__file__).parents[1] / "index.html"
page = path.read_text(encoding="utf-8")

availability = '''
    <section class="availability-bar" aria-label="Check availability"><div class="availability-copy"><small>MAKE A LITTLE SPACE FOR YOURSELF</small><b>Your days by the sea start here.</b></div><form id="availability-form"><label>CHECK IN<input id="arrival-date" type="date" required></label><label>CHECK OUT<input id="departure-date" type="date" required></label><label>GUESTS<select aria-label="Guests"><option>1 guest</option><option selected>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option></select></label><button type="submit">Check availability <span>↗</span></button></form></section>'''
page = page.replace('\n    <section class="intro section" id="about">', availability + '\n    <section class="intro section" id="about">', 1)

contact_form = '''
      <form class="contact-form" id="contact-form"><div class="form-heading"><span class="eyebrow"><span></span> WE'RE HAPPY TO HELP</span><h3>Send a little note.</h3></div><div class="form-fields"><label>Your name<input name="name" autocomplete="name" required placeholder="Name"></label><label>Email address<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label></div><label class="topic-label">What can we help with?<select name="topic"><option>Booking question</option><option>Rooms and availability</option><option>Dining and experiences</option><option>Wellness</option><option>Something else</option></select></label><label class="message-label">Your message<textarea name="message" required rows="3" placeholder="Tell us a little about what you need…"></textarea></label><button type="submit">Send enquiry by email <span>↗</span></button><small>Your email app will open with your message addressed to KO-SA.</small></form>'''
page = page.replace('\n    </section>\n    <section class="last-call">', contact_form + '\n    </section>\n    <section class="last-call">', 1)
path.write_text(page, encoding="utf-8")

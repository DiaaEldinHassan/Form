import React from "react";
import "./Landing.css";

function Landing() {
  const [checked, setChecked] = React.useState({
    "General Enquiry": false,
    "Support Request": false,
  });
  const [form, setForm] = React.useState({
    FirstName: "",
    LastName: "",
    Email: "",
    Query: "",
    Message: "",
    Consent:""
  });
  const [active, setActive] = React.useState(false);
  function handleForm(e) {
    e.preventDefault();
    console.log(form)
    setActive(true);
    let val = Object.keys(form);
    val.map((e) => {
      if (form[e] === "") {
        let variable = document.getElementsByName(e);
        if (variable.length > 1) {
          for (let i = 0; i < variable.length; i++) {
            variable[i].style.outline = "solid .1em hsl(0, 66%, 54%)";
          }
        } else {
          variable[0].style.outline = "solid .1em hsl(0, 66%, 54%)";
        }
      }
      if (form[e] !== "") {
        let variable = document.getElementsByName(e);
        if (variable.length > 1) {
          for (let i = 0; i < variable.length; i++) {
            variable[i].style.outline = "solid .1em hsl(169, 82%, 27%)";
          }
        } else {
          variable[0].style.outline = "solid .1em hsl(169, 82%, 27%)";
        }
        
      }
    });
  }
  function handleQuery(e) {
    let value = e.target.innerText || e.target.placeholder;
    if (value === "General Enquiry") {
      setChecked({ "General Enquiry": true, "Support Request": false });
    } else if (value === "Support Request") {
      setChecked({ "General Enquiry": false, "Support Request": true });
    } else {
      setChecked({ "General Enquiry": false, "Support Request": false });
    }
    setForm({ ...form, Query: value });
  }
  return (
    <div className="landing">
      <h1>Contact Us</h1>
      <form>
        <div className="fullName">
          <div className="name">
            <label htmlFor="fName">
              First Name <span>*</span>
            </label>
            <input
              type="text"
              name="FirstName"
              id="name"
              onChange={(e) => setForm({ ...form, FirstName: e.target.value })}
              required
            />
            {active === true ? (
              form.FirstName === "" ? (
                <p>This field is required</p>
              ) : null
            ) : null}
          </div>
          <div className="name">
            <label htmlFor="lName">
              Last Name <span>*</span>
            </label>
            <input
              type="text"
              name="LastName"
              id="name"
              onChange={(e) => setForm({ ...form, LastName: e.target.value })}
              required
            />
            {active === true ? (
              form.LastName === "" ? (
                <p>This field is required</p>
              ) : null
            ) : null}
          </div>
        </div>
        <label htmlFor="email">
          Email Address <span>*</span>
        </label>
        <input
          type="email"
          name="Email"
          id="email"
          onChange={(e) => setForm({ ...form, Email: e.target.value })}
          required
        />
        {active === true ? (
          form.Email === "" ? (
            <p>Please enter your email</p>
          ) : form.Email.includes("@") == false ? (
            <p>Please enter a valid email</p>
          ) : null
        ) : null}
        <label htmlFor="query">
          Query Type <span>*</span>
        </label>
        <div className="query">
          <div
            className="radioInput"
            name="Query"
            style={{
              backgroundColor:
                checked["General Enquiry"] === true
                  ? "hsla(169, 82%, 27%,20%)"
                  : "transparent",
            }}
            onClick={handleQuery}
          >
            <input
              type="radio"
              id="query1"
              placeholder="General Enquiry"
              checked={checked["General Enquiry"]}
            />
            <label htmlFor="GeneralEnquiry">General Enquiry</label>
          </div>
          <div
            className="radioInput"
            name="Query"
            style={{
              backgroundColor:
                checked["Support Request"] === true
                  ? "hsla(169, 82%, 27%,20%)"
                  : "transparent",
            }}
            onClick={handleQuery}
          >
            <input
              type="radio"
              id="query2"
              placeholder="Support Request"
              checked={checked["Support Request"]}
            />
            <label htmlFor="SupportRequest">Support Request</label>
          </div>
        </div>
        {active === true ? (
          form.Query === "" ? (
            <p>Please select your query</p>
          ) : null
        ) : null}
        <label htmlFor="message">
          Message <span>*</span>
        </label>
        <textarea name="Message" id="message" onChange={(e)=>setForm({...form,Message:e.target.value})} required></textarea>
        {active === true ? (
          form.Message === "" ? (
            <p>This field is required</p>
          ) : null
        ) : null}
        <div className="consent">
  <input
    type="checkbox"
    name="Consent"
    checked={form.Consent}
    onChange={(e) => setForm({ ...form, Consent: e.target.checked })}
    required
  />
  <label>I consent to being contacted by the team</label>
</div>
{active === true && !form.Consent ? (
  <p>Please confirm your consent to continue</p>
) : null}
        <button type="submit" onClick={handleForm}>
          Submit
        </button>
      </form>
      <div className="footer">
        <p style={{color:"black"}}>© Coded By <a style={{color:"red"}} href="https://github.com/DiaaEldinHassan" target="blank">Diaa Eldin Hassan</a></p>
        <p>Privacy Policy</p>
      </div>
    </div>
  );
}
export default Landing;

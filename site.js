// Signup page: preselect the plan passed as ?plan=, and show a confirmation on submit.
// There is no backend yet, so nothing is sent anywhere.
var form = document.querySelector(".signup-form");
if (form) {
  var plan = new URLSearchParams(location.search).get("plan");
  var known = [].some.call(form.plan.options, function (o) { return o.value === plan; });
  if (known) form.plan.value = plan;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var done = document.querySelector(".signup-done");
    done.querySelector(".signup-email").textContent = form.email.value;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
}

class MicrosoftAuthPage {
  static emailInput = 'input[type="email"], input[name="loginfmt"], input[id="i0116"]';
  static passwordInput = 'input[type="password"], input[name="passwd"], input[id="i0118"]';
  static nextButton = 'input[type="submit"], button:has-text("Next"), button:has-text("Sign in"), #idSIButton9';
  static yesButton = 'input[type="submit"][value="Yes"], button:has-text("Yes"), #idSIButton9';
}

module.exports = MicrosoftAuthPage;


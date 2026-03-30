class ToggleSwitch extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.state = { checked: false };
  }
  /**
   * connectedCallback is called when the element is added to the DOM.
   * This is a good place to set up event listeners or initialize the component's state.
   */
  connectedCallback() {
    this.shadowRoot.innerHTML = /** HTML */ `
    <style>
    *{
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    }
    
    label.toggle-label{
    display: flex;
    align-items: center;
    height: 80px;
    background-image: linear-gradient(to top, #a8edea 0%, #fed6e3 100%);
    padding: 0 1.5rem;
    border-radius: 0.8rem;
    cursor: pointer;
    }
    input#toggle{
    display: none;
    }
    .slider{
    position: relative;
    width: 90px;
    height: 30px;
    background-color: #fff;
    border-radius: 3rem;
    }
    .slider__circle{
    display: block;
    width:36px;
    height: 36px;
    border-radius: 50%;
    background-image: linear-gradient(to top, #a8edea 0%, #fed6e3 100%);
    position: absolute;
    top: 50%;
    left: 0;
   transform: translateY(-50%);
    transition: transform 0.3s;
  }
  .slider__label{
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background-color: #fff;
    margin-left: 1.5rem;
    transition: 0.4s;
  }
  input#toggle:checked ~ .slider .slider__circle{
    transform: translate(54px, -50%);
  }
  input#toggle:checked ~ .slider__label{
    background-color: #a8edea;
  }
  </style>
    <label  class="toggle-label">
        <input type="checkbox" id="toggle"  ${this.state.checked ? "checked" : ""}>
        <div class="slider">
          <span class="slider__circle"></span>
        </div>
        <span class="slider__label"></span>
    </label>
      `;
      const toggleInput = this.shadowRoot.querySelector("#toggle");
      toggleInput.addEventListener("change", (event) => {
        this.state.checked = event.target.checked;
        this.dispatchEvent(new CustomEvent("toggle-change", {
          detail: { checked: this.state.checked },
          bubbles: true,
          composed: true
        }));
      })
  }

}

customElements.define("app-toggle-switch", ToggleSwitch);

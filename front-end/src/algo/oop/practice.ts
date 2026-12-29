// // class Card {
// //   title: string;

// //   constructor(title: string) {
// //     this.title = title;
// //   }

// //   render(): string {
// //     return `${this.title}`;
// //   }
// // }

// // const myCard = new Card('Привет world');
// // console.log(myCard.render());

// class Button {
//   label: string;
//   isDisabled = false;

//   constructor(label: string) {
//     this.label = label;
//   }

//   disable(): void {
//     this.isDisabled = true;
//   }

//   render(): string {
//     if (this.isDisabled) {
//       return `<button disabled>${this.label}</button>`;
//     }
//     return `<button>${this.label}</button>`;
//   }
// }

// const button = new Button('Кнопка');

// console.log(button.render());
// button.disable();
// console.log(button.render());

// class Input {
//   public placeholder: string;
//   private value = '';

//   constructor(placeholder: string) {
//     this.placeholder = placeholder;
//   }

//   setValue(newValue: string): void {
//     if (newValue.trim().length > 20) {
//       //
//     }
//     this.value = newValue.trim();
//   }

//   getValue(): string {
//     return this.value;
//   }
//   render(): string {
//     return `<input placeholder=${this.placeholder} value='${this.value}'/>`;
//   }
// }

// const firstInput = new Input('text');
// const secondInput = new Input('text');
// const thirdInput = new Input('text');
// console.log(firstInput.getValue());
// secondInput.setValue('  Привет  ');
// console.log(secondInput.getValue());
// thirdInput.setValue('123456789123456789123');
// console.log(thirdInput.getValue());

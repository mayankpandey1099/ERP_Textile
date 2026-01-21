/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(44,165,141)',
        color1: 'rgb(143, 143, 143)',
        color2: 'rgb(44, 165, 141)',  //#2ca58d
        "custom-green": '#2DEFC6',
        color3: "#d9d9d9",
        "gray-custom": "#f0f2f5",
        color4: "#f1f1f1"
      },
      borderWidth: {
        '3': '3px',
      },
      spacing: {
        '-50px': '-50px',
        '-40px': '-40px',
        '-10px': '-10px',
        '5px': '5px',
        '10px': '10px',
        '15px': '15px',
        '30px': '30px',
        '50px': '50px',
        '60px': '60px',
        '80px': '80px'
      },
      fontSize: {
        '14px': '14px',
        '15px': '15px',
        '20px': '20px',
        '30px': '30px', 
        '40px': '40px',
      },
      width: {
        '5px': '5px',
        '10px': '10px',
        '15px': '15px',
        '30px': '30px',
        '40px': '40px',
        '50px': '50px',
        '60px': '60px',
        '70px': '70px',
        '80px': '80px',
        '90px': '90px',
        '100px': '100px',
        '120px': '120px',
        '150px': '150px',
        '200px': '200px',
        '250px': '250px',
        '300px': '300px'
      },
      height: {
        '5px': '5px',
        '10px': '10px',
        '15px': '15px',
        '30px': '30px',
        '40px': '40px',
        '50px': '50px',
        '60px': '60px',
        '80px': '80px',
        '90px': '90px',
        '100px': '100px',
        '150px': '150px',
        '200px': '200px',
        '250px': '250px',
        '300px': '300px',
        '500px': '500px'
      }
    },
  },
  plugins: [],
};

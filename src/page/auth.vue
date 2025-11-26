<template>
  <slot></slot>
</template>
<style scoped>
.videopage {
  width: 45vw;
  height: 100vh;
  object-fit: cover;
  background-color: transparent;
  filter: blur(10px);
  /* opacity: 0.9; */
  transform: scale(1.25);
  position: fixed;
  z-index: -1;
}
.mainPage {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  align-items: end;
  justify-content: center;
}
.container {
  height: 100vh;
  width: 50%;
  background-color: rgba(14, 16, 53, 0.96);
  border: 1px dotted black;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  justify-content: center;
}
.formPage {
  display: flex;
  flex-direction: column;
  color: rgba(255, 255, 255, 0.816);
  padding: 1rem 0.5rem 1rem;

}
.inputfield {
  height: 2.3rem;
  width: 90%;
  border-radius: 5px;
  color: rgba(202, 181, 181, 0.912);
  padding: 0.7rem;
  background-color: rgba(109, 107, 107, 0.211);
  outline: none;
  border: 2px solid rgba(10, 1, 21, 0.423);
}
.labelfield {
  padding: 1rem 0rem 0.5rem;
  font-size: 1.2rem;
}
.heading {
  font-size: 3rem;
  color: rgb(244, 239, 224);
}

.submitButton {
  height: 3rem;
  width: 10rem;
  margin-top: 2rem;
  border-radius: 5px;
  color: rgba(255, 255, 255, 0.912);
  padding: 0.7rem;
  background-color: rgba(83, 87, 152, 0.607);
  outline: none;
  border: 2px solid rgba(10, 1, 21, 0.423);
}
.submitButton:hover {
  background-color: rgba(83, 87, 152, 0.907);
  cursor: pointer;
}
.backButton {
  color: rgba(255, 255, 255, 0.816);
  font-size: 0.9rem;
}
.error{
    color: red;
    font-size: 0.8rem;
    white-space: pre-line;
}

.auth{
  
  border-top: 0.5px dotted rgba(255, 255, 255, 0.505);
  display: flex;
  justify-content: center;
}

.google_auth{
  margin: 30px 0px;
  width: 60%;
  height: 2rem;
  /* font-weight: bold; */
  font-size: 1rem;
  font-family: 'Times New Roman', Times, serif;
  outline: none;
  border-radius: 10px;
  cursor: pointer;
  /* border: 2px solid rgba(10, 1, 21, 0.423); */
  background-color: rgba(250, 250, 250, 0.784);
  color: #444;
}

.password-wrapper{
  position: relative;
  width: 100%;
}
.eye-icon{
  position: absolute;
  /* right: 1px; */
  top: 50%;
  right : 80px;
  transform: translateY(-50%);
  cursor: pointer;
  font-size: 20px;
}
</style>

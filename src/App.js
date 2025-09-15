import React, { useState } from "react";

function App() {
  return(
    <>
   <header class="hide-when-mobile">
      <h1>React Course</h1>

      <ul class="flex">
        <li class="main-list">
          <a class="main-link" href="href"> HTML </a>

          <ul class="sub-ul">
            <li><a href="www">Full Course</a></li>
            <li><a href="www">Crash Course</a></li>
            <li><a href="www">learn in 1h</a></li>
          </ul>
        </li>

        <li class="main-list">
          <a class="main-link" href="href"> CSS </a>

          <ul class="sub-ul">
            <li><a href="www">Full Course</a></li>
            <li><a href="www">CSS Examples</a></li>

            <li class="mini-projects">
              <a href="www">mini projects&nbsp; + </a>

              <ul class="sub-sub-ul">
                <li><a href="www">project 1</a></li>
                <li><a href="www">project 2</a></li>
                <li><a href="www">project 3</a></li>
              </ul>
            </li>
          </ul>
        </li>

        <li class="main-list">
          <a class="main-link" href="href"> JavaScript </a>
          <ul class="sub-ul sub-of-js">
            <li><a href="www">coming soon&href128293;</a></li>
          </ul>
        </li>
      </ul>
    </header>

    <header class="show-when-mobile">
      <h1>React Course</h1>

      <label class="absolute" for="burger">
        <i class="fas fa-bars"></i>
      </label>

      <input id="burger" type="checkbox" />

      <div class="show-on-click">
        <div class="main-div">
          <label for="html">HTML <i class="fas fa-plus"></i> </label>
          <input id="html" type="checkbox" />

          <ul class="sub-div">
            <li><a href="www">Full Course</a></li>
            <li><a href="www">Crash Course</a></li>
            <li><a href="www">learn in 1h</a></li>
          </ul>
        </div>

        <div class="main-div">
          <label for="css">CSS <i class="fas fa-plus"></i> </label>
          <input id="css" type="checkbox" />

          <ul class="sub-div">
            <li><a href="www">Full Course</a></li>
            <li><a href="www">CSS Examples</a></li>

            <li>
              <label class="mini-projects" for="mini"
                >mini projects <i class="fas fa-plus"></i>
              </label>
              <input id="mini" type="checkbox" />

              <ul class="sub-sub-div">
                <li><a href="www">project 1</a></li>
                <li><a href="www">project 2</a></li>
                <li><a href="www">project 3</a></li>
              </ul>
            </li>
          </ul>
        </div>

        <div class="main-div">
          <label for="js">JavaScript <i class="fas fa-plus"></i> </label>
          <input id="js" type="checkbox" />

          <ul class="sub-div">
            <li><a href="www">coming soon&href128293;</a></li>
          </ul>
        </div>
      </div>
    </header>

    <main>
      Responsive Dropdown Menu Bar<br />
      Built with HTML & CSS
    </main>

    <footer>
      React Course - Level 1 (session 1)
      <span>&href129505;</span>
    </footer>
  </>
  );
}

export default App;



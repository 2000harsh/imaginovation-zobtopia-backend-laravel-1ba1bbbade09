<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Grade Diagnostic Report</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      font-size: 14px;
      color: #000;
    }

    h1 {
      margin: 10px 0;
    }
    h3 {
      text-decoration: underline;
      font-weight: 400;
      font-size: 20px;
      color: #1A1A1A;
    }
    h4 {
      font-weight: 400;
      font-size: 22px;
      color: #4D4D4D;
    }

    hr {
      margin: 0;
      border: 1px solid #ccc;
    }

    .student-total {
      display: inline-block;
      margin: 10px 0;
    }

    .page {
      margin-top: 10px;
    }

    .page-break {
      page-break-before: always;
    }

    .title-container {
      width: 100%;
      margin-bottom: 15px;
    }

    .title-section {
      display: inline-block;
      width: 55%;
      vertical-align: top;
    }


    .pyramid-container {
      width: 180px;
      height: 180px;
      margin: 20px 0;
      position: relative;
    }


    .html-triangle {
      display: block;
      width: 0;
      height: 0;
      border-left: 100px solid transparent;
      border-right: 100px solid transparent;
      border-bottom: 173.2px solid #2ca02c;
      margin-bottom: 15px;
    }


    .svg-pyramid {
      display: block;
    }


    @media print {
      .html-triangle {
        display: none;
      }

      .svg-pyramid {
        display: block;
        width: 200px;
        height: 173.2px;
      }

      .page-break {
        page-break-before: auto;
        margin-top: 0;
      }
    }

    .legend {
      width: 100%;
      margin-top: 1rem;
    }

    .legend-item {
      display: inline-block;
      width: 30%;
      vertical-align: top;
      margin-top: 1.6rem;
      font-size: 12px;
    }

    .color-box {
      display: inline-block;
      width: 10px;
      height: 10px;
      margin-right: 5px;
      vertical-align: middle;
    }

    .green { background-color: #4CAF50; }
    .yellow { background-color: #FFC107; }
    .red { background-color: #F44336; }

    .result-by-stage {
      margin-top: 3.5rem;
    }

    .result-title {
      font-size: 9px;
    }

    .bar-container {
      background-color: #eee;
      height: 8px;
      width: 100%;
      margin-bottom:10px;
    }
     .bar-container2 {
      background-color: #eee;
      height: 8px;
      width: 100%;
    }
    .bar-title {
      height: 20px;
      width: 100% !important;
      text-align: center;
    }
    .bar-title > div {
      display: inline-block;
      font-size: 12px;
      vertical-align: middle;
}

    .bar-green,
    .bar-yellow,
    .bar-red {
      float: left;
      height: 16px;
    }

    .bar-green { background-color: #4CAF50; }
    .bar-yellow { background-color: #FFC107; }
    .bar-red { background-color: #F44336; }

    .table-view {
      margin-top: 30px;
      margin-bottom: -20px;
      background-color: #F0f0f0;
      padding: 8px;
    }

    .table-view > div {
      margin-bottom: 10px;
    }

    .table-sec-row {
      width: 100%;
    }

    .table-sec-row > div {
      display: inline-block;
      width: 49%;
      vertical-align: top;
    }

    .table-sec-row > div:last-child {
  text-align: right;
}

    .table-title {
      display: inline-block;
      margin-bottom: 10px;
    }

    .table-content {
      font-weight: bold;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }

    table, th, td {
      border: 1px solid #F2F2F2;
    }

    th {
       background-color: #E6E6E6;
    }

    th, td {
      padding: 8px;
      text-align: left;
    }

    td:nth-child(2) {
  width: 70%;
}

    .results-wrapper {
      width: 100%;
    }

   .results-wrapper > div:nth-child(1),
.results-wrapper > div:nth-child(3) {
  display: inline-block;
  width: 48%;
  vertical-align: top;
}

.results-wrapper > div:nth-child(2) {
  display: inline-block;
  width: 0.1%;
  vertical-align: top;
}

    .pyramid-wrapper {
      width: 100%;
    }
    .pyramid-wrapper > div {
      display: inline-block;
      width: 49%;
      vertical-align: top;
    }

    .pyramid-wrapper > div:nth-child(2) > div {
  display: block;
  width: 100%;
  margin-left: 3rem;
}

.result-by-stage-sections {
  width: 100%;
}
.result-by-stage-sections > div:nth-child(1) {
  display: inline-block;
  width: 25%;
  vertical-align: middle;
  text-align: right;
  margin-right: 8px;
}

.result-by-stage-sections > div:nth-child(2) {
  display: inline-block;
  width: 70%;
  vertical-align: middle;
}

.vertical-line {
  height: 30%;
  width: 0.5px;
  text-align: center;
  background-color: #ccc;
  display: inline-block;
  margin-right: 18px;
  margin-top: 5.5rem;
}

.header-table {
  border-collapse: collapse;
  border: none;
  margin-top: 0;
}
.header-table td,
.header-table th {
  border: none;
  padding: 6px 8px;
}

.header-title {
  font-size: 18px;
  color: black;
  font-weight: 400;
}

.header-content {
  color: #333333;
  font-size: 18px;
}

  </style>
</head>
<body>
  <h1>Diagnostic Results</h1>
  <hr/>
  <div>
    <table class="header-table">
      <tbody>
        <tr>
          <td><span class="header-title">School:</span></td>
          <td><span class="header-content">{{ $grade['school']['school_name'] ?? '' }}</span></td>
        </tr>
        <tr>
          <td><span class="header-title">Grade:</span></td>
          <td><span class="header-content">{{ $grade['grade_name'] ?? '' }}</span></td>
        </tr>
        <tr>
          <td><span class="header-title">Academic Year:</span></td>
          <td><span class="header-content">{{ date('n') < 6 ? (date('Y') - 1) . "-" . date('Y') : date('Y') . "-" . (date('Y') + 1) }}</span></td>
        </tr>
        <tr>
          <td><span class="header-title">Time Period:</span></td>
          <td><span class="header-content">01/07/2024 - 30/06/2025</span></td>
        </tr>
      </tbody>
    <table>
  </div>
  <hr/>

  <h3>Criterion Referenced</h3>
  <span class="student-total">Students Assessed/Total: <b>96/100</b></span>


  <div class="results-wrapper">

       <div class="overall-result">
          <div class="title-section">
            <h4>Overall Result</h4>
          </div>
          <div class="pyramid-wrapper">
            <div class="pyramid-container">
              <!-- <div class="html-triangle"></div> -->
                <img id="pyramid-image" src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0ic3ZnLXB5cmFtaWQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIxNzMuMiIgdmlld0JveD0iMCAwIDIwMCAxNzMuMiI+Cjxwb2x5Z29uIHBvaW50cz0iMTAwLDAgMCwxNzMuMiAyMDAsMTczLjIiIGZpbGw9IiNGNDQzMzYiPjwvcG9seWdvbj4KPHBvbHlnb24gcG9pbnRzPSIxMDAsMCAyNSwxMzAgMTc1LDEzMCIgZmlsbD0iI2ZmYmYwMCI+PC9wb2x5Z29uPgo8cG9seWdvbiBwb2ludHM9IjEwMCwwIDYwLDcwIDE0MCw3MCIgZmlsbD0iIzJjYTAyYyI+PC9wb2x5Z29uPgo8L3N2Zz4=" alt="SVG Pyramid" />

                <svg class="svg-pyramid" xmlns="http://www.w3.org/2000/svg" width="200" height="173.2" viewBox="0 0 200 173.2">
                  <polygon points="100,0 0,173.2 200,173.2" fill="#d62728"/>
                  <polygon points="100,0 30,130 170,130" fill="#ffbf00"/>
                  <polygon points="100,0 70,90 130,90" fill="#2ca02c"/>
                </svg>
            </div>

            <div class="legend">
              <div class="legend-item"><div class="color-box green"></div>Proficient <br/> 15%</div>
              <div class="legend-item"><div class="color-box yellow"></div> Developing <br/> 56%</div>
              <div class="legend-item"><div class="color-box red"></div> Needs Support <br/> 30%</div>
            </div>
          </div>
        </div>


       <div class="vertical-line"></div>



        <div>
          <div class="title-section">
            <h4>Result By Stages</h4>
          </div>
        <div class="result-by-stage">

          <div class="result-by-stage-sections">
            <div>
                <p class="result-title">Number Recognition</p>
            </div>
            <div class="bar-container2">
              <div class="bar-green" style="width: 30%"></div>
              <div class="bar-yellow" style="width: 40%"></div>
              <div class="bar-red" style="width: 30%"></div>
            </div>
          </div>

          <div class="result-by-stage-sections">
            <div>
              <p class="result-title">Basic Shapes</p>
            </div>
            <div class="bar-container2">
              <div class="bar-green" style="width: 20%"></div>
              <div class="bar-yellow" style="width: 30%"></div>
              <div class="bar-red" style="width: 50%"></div>
            </div>
          </div>

          <div class="result-by-stage-sections">
            <div>
              <p class="result-title">Color Identification</p>
            </div>
            <div class="bar-container2">
              <div class="bar-green" style="width: 25%"></div>
              <div class="bar-yellow" style="width: 35%"></div>
              <div class="bar-red" style="width: 40%"></div>
            </div>
          </div>

          <div class="result-by-stage-sections">
            <div>
              <p class="result-title">Counting Skills</p>
            </div>
            <div class="bar-container2">
              <div class="bar-green" style="width: 35%"></div>
              <div class="bar-yellow" style="width: 45%"></div>
              <div class="bar-red" style="width: 20%"></div>
            </div>
          </div>
        </div>
      </div>


  </div>


  <!-- </div> -->

  <div class="table-view">
    <div>
      <span class="table-title">Table View:</span><br/>
      <span class="table-content">Mission Summary</span>
    </div>
    <div class="table-sec-row">
      <div>
        <span class="table-title">Show Result By:</span><br/>
        <span class="table-content">Grade</span>
      </div>
      <div>
        <span class="table-content"></span><br/>
        <span class="table-title">showing 4 of 4</span>
      </div>
    </div>
  </div>

  <table>
     <colgroup>
      <col style="width: 15%">
      <col style="width: 70%">
      <col style="width: 15%">
     </colgroup>
    <thead>
      <tr>
        <th>Grade</th>
        <th>Overall Grade-Level Placement</th>
        <th>Students Assessed/Total</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>k1</td>
        <td>
          <div class="bar-title">
            <div style="width: 30%">30%</div>
            <div style="width: 38%">40%</div>
            <div style="width: 30%">30%</div>
          </div>
          <div class="bar-container">
            <div class="bar-green" style="width: 30%"></div>
            <div class="bar-yellow" style="width: 40%"></div>
            <div class="bar-red" style="width: 30%"></div>
          </div>
        </td>
        <td>27/30</td>
      </tr>
      <tr>
        <td>k2</td>
        <td>
           <div class="bar-title">
            <div style="width: 20%">20%</div>
            <div style="width: 30%">30%</div>
            <div style="width: 48%">50%</div>
          </div>
          <div class="bar-container">
            <div class="bar-green" style="width: 20%"></div>
            <div class="bar-yellow" style="width: 30%"></div>
            <div class="bar-red" style="width: 50%"></div>
          </div>
        </td>
        <td>23/25</td>
      </tr>
      <tr>
        <td>k3</td>
        <td>
          <div class="bar-title">
            <div style="width: 40%">40%</div>
            <div style="width: 38%">40%</div>
            <div style="width: 20%">20%</div>
          </div>
          <div class="bar-container">
            <div class="bar-green" style="width: 40%"></div>
            <div class="bar-yellow" style="width: 40%"></div>
            <div class="bar-red" style="width: 20%"></div>
          </div>
        </td>
        <td>24/26</td>
      </tr>
      <tr>
        <td>k4</td>
        <td>
          <div class="bar-title">
            <div style="width: 20%">20%</div>
            <div style="width: 28%">30%</div>
            <div style="width: 50%">50%</div>
          </div>
          <div class="bar-container">
            <div class="bar-green" style="width: 20%"></div>
            <div class="bar-yellow" style="width: 30%"></div>
            <div class="bar-red" style="width: 50%"></div>
          </div>
        </td>
        <td>18/19</td>
      </tr>
    </tbody>
  </table>
</body>
</html>

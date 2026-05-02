const fs = require('fs');

let html = fs.readFileSync('src/index.html', 'utf8');

// Find the grid
const gridStart = html.indexOf('<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">');
const gridEndStr = "        </div>\n      </div>\n    </div>\n  </section>\n  <!-- End Pricing Section -->";
const gridEnd = html.indexOf(gridEndStr);

if (gridStart === -1 || gridEnd === -1) {
    console.log("Could not find grid bounds.");
    process.exit(1);
}

// Extract the grid
const originalGrid = html.substring(gridStart, gridEnd + 14); // up to the end of the `</div>` closing the inner border grid actually wait.

// Let's accurately parse where it ends.
// </div> </div> is the close.
console.log("Found grid");

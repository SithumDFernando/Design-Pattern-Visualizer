# UI/UX Issues to Address

The following UI/UX issues need to be resolved to improve the usability and visual presentation of the Design Pattern Visualizer. 

## 1. Messy UML Diagrams
In the current version of the architecture structure, the UML diagrams are messy. Specifically:
- Connections and arrows overlap or are poorly routed.
- Text on the arrows is sometimes not visible or illegible.
**Task:** Adjust the spatial orientation of classes, arrows, and texts to present them cleanly and properly, without altering the meaning or flow of the design patterns.

## 2. Scrollability and Container Heights
Currently, the code block is not vertically scrollable (only horizontally). This forces the user to scroll the entire page up and down repeatedly to see the sequence visualization and the play button, then back to the code.
**Task:**
- Make the code block vertically scrollable.
- Reduce the height of both main containers (architecture box and code examples box) appropriately without disrupting the sequence diagram.
- Match the height of the code block to the architecture block.
- **Suggestion:** Move the play/pause control tab and instruction text components *above* the sequence diagram (but keep them below the architecture tabs) so they remain visible without scrolling down.

## 3. Code Highlighting Accuracy and Auto-Scrolling
Code highlighting during sequence steps does not work properly. It frequently highlights the wrong portion of the code (e.g., highlighting just comments instead of the actual logic).
**Task:** 
- Fix the line highlighting logic so it targets the correct lines accurately.
- Implement an **auto-scroll** feature: if the specifically highlighted code part is out of the user's current view, the code container should automatically scroll to center that highlighted portion.

## 4. Multi-Language Support Consistency
**Task:** For all patterns, implement the same code example in 5 languages:
- Java
- C++
- Python
- JavaScript/TypeScript
- Go

Add the exact same set of explanatory comments at the suitable locations across all language implementations, and ensure the code highlight effect is applied correctly for every language during sequence steps.

Add drop down menu for langauge and set the default language to Java (as it is widely used and understood). Make sure the drop down menu is styled to match the overall aesthetic of the website.


## 5. UI Responsiveness
**Task:** Make the entire user interface fully responsive across different screen sizes (mobile, tablet, desktop). Ensure the two-column layout falls back gracefully on smaller screens.

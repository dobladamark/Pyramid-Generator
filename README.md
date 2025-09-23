# Pyramid-Generator

The pyramid function generates a string representation of a pyramid using a specified character.
The pyramid can either point upwards (vertex at the top) or downwards (vertex at the bottom) depending on the boolean argument provided.

Each row of the pyramid:

-Starts with spaces to keep the pyramid centered.

-Contains an odd number of pattern characters (1, 3, 5, …).

-Grows by 2 characters per row when upright, and shrinks by 2 characters per row when inverted.

-The output string always begins and ends with a newline character (\n).

Parameters

-pattern (string): The character (or string) used to build the pyramid.

-rows (number): The number of rows (height) of the pyramid.

-isDown (boolean):

  -false → pyramid points upwards.

  -true → pyramid points downwards.

Returns

-A string containing the pyramid shape.

How It Works

1. The loop starts from the top (0) if the pyramid is upright, or from the bottom (rows - 1) if inverted.

2. For each row:

 -Spaces = " ".repeat(rows - i - 1) → centers the row.

 -Characters = pattern.repeat(2 * i + 1) → ensures the row has an odd number of characters.

3. Each row string is appended to the result with a newline (\n).

4. The final pyramid string is returned.

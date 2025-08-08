This project tested the limits of my capabilities. I have spent several days trying to figure out different things. In between breaks
I would read up on looping through arrays and different ways to pull information. The hardest part to figure out was to loop through the
array of objects and to render the question and answers onto the screen. Once I figured that out, I then had to figure out how to remove the previous question and answers and rendering the next one. It took me some time to figure out because at first it was just stacking everything
on top of each other and going off screen. Creating the html document in a way where the javascript was able to interact with it was a neat task.
At first I couldn't figure out why none of my buttons worked, because I had functions made for the quiz to go on and to restart and etc... I had
to research yet again why I couldn't get them to work. I watched videos and even looked through stack overflow. Then it clicked. I had no event listeners. Looping through the array was easy enough. Everyone had a different way of doing it but I ended up going with the majority and using a regular for loop for the question and a .forEach for the answers. I used the .slice array method to return a copy of the array and then ran them through my shuffle function to mix them up and then used the .foreach method to render them and create buttons on the screen.

I made it to where the buttons are hidden until an answer is selected and when you get through the array.length, the quiz results are shown on the next page. Then the restart quiz button is shown.

Overall, once I got the hang of it, I began to understand more and more. The only one I still have a little trouble with is the .forEach method.
I understand how it works and how disabling the buttons works in the event listeners but from many videos and suggestions this line had to be added and I still don't understand why -- if (b.dataset.correct === 'true') b.classList.add('correct'); -- . I understand what it does but It had me confused when they were talking about it at first. I figure this is part of learning and growing and there are many more things in front of me to learn and all I can do is keep pushing and keep getting better!

Also, I wish the Assignment instructions were available when I started this because that would have made this so much easier! But, I'm grateful for how much I learned and it was a fun experience!

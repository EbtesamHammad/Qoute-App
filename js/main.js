var arrayOfQoutes =[
    {'qoute':' “Be yourself; everyone else is already taken.”',
    'auther':  'Oscar Wilde'
    },
    {'qoute':' “So many books, so little time.”',
    'auther':  'Frank Zappa'
    },
    {'qoute':' “A room without books is like a body without a soul.”',
    'auther':  'Marcus Tullius Cicero'
    },
    {'qoute':' “Be who you are and say what you feel, because those who mind do not matter, and those who matter do not mind.”',
    'auther':  'Bernard M. Baruch'
    },
    {'qoute':' “Be the change that you wish to see in the world.”',
    'auther':  'Mahatma Gandhi'
    },
    {'qoute':' “If you tell the truth, you do not have to remember anything.”',
    'auther':  'Mark Twain'
    },
    {'qoute':'Don’t walk in front of me… I may not follow Don’t walk behind me… I may not lead Walk beside me… just be my friend”',
    'auther':  'Albert Camus'
    },
    {'qoute':'“Friendship ... is born at the moment when one man says to another "What! You too? I thought that no one but myself . . .”',
    'auther':  'C.S. Lewis, The Four Loves'
    },
    {'qoute':'“To live is the rarest thing in the world. Most people exist, that is all.”',
    'auther':  'Oscar Wilde'
    },
    {'qoute':'“Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that.”',
    'auther':  'Martin Luther King Jr'
    }
];
var quoteOutput = document.getElementById("quoteOutput");
var autherOutput = document.getElementById("autherOutput");
var lastIndex = -1;
function displayQoute(){

    do {
        random = Math.floor(Math.random() * arrayOfQoutes.length);
    } while (random === lastIndex);

    lastIndex = random;


    quoteOutput.textContent = arrayOfQoutes[random].qoute;
    autherOutput.textContent = arrayOfQoutes[random].auther;


}


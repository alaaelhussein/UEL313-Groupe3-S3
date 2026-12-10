<?php

// Doctrine (db)
$app['db.options'] = array( // A.S: unacceptable standarts of code, simple pass, has to be changed (would use something like infisical auth vault)
    'driver'   => 'pdo_mysql',
    'charset'  => 'utf8',
    'host'     => 'localhost',  
    'port'     => '3306',
    'dbname'   => 'watson',
    'user'     => 'watson',
    'password' => 'watson'
);

// enable the debug mode
$app['debug'] = true; //A.S: does this change when in-prod? (checked: prod.php has it set to false, dev.php has it set to true)

// define log parameters
$app['monolog.level'] = 'INFO'; 

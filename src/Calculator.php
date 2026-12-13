<?php
namespace App;

class Calculator
{
    public function divide(int $a, int $b): int
    {
        return $a / $b + $this->missing;
    }
}

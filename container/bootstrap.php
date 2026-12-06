<?php

declare(strict_types=1);

use Elabftw\Elabftw\Db;
use Elabftw\Enums\Usergroup;
use Elabftw\Interfaces\PasswordInterface;
use Elabftw\Models\Users\Users;

require '/elabftw/vendor/autoload.php';

$db = Db::getConnection();
if ((int) $db->q('SELECT COUNT(*) FROM users WHERE is_sysadmin = 1')->fetchColumn() > 0) {
    return;
}

$email = getenv('STARTOS_ADMIN_EMAIL');
$hash = getenv('STARTOS_ADMIN_HASH');
if (!$email || !$hash) {
    throw new RuntimeException('Set up the administrator in StartOS before opening eLabFTW.');
}

$password = new class ($hash) implements PasswordInterface {
    public function __construct(private readonly string $hash) {}

    public function toHash(): string
    {
        return $this->hash;
    }
};

(new Users())->createOne(
    email: $email,
    teams: [1],
    localPassword: $password,
    firstname: 'Lab',
    lastname: 'Administrator',
    usergroup: Usergroup::Sysadmin,
    automaticValidationEnabled: true,
    alertAdmin: false,
);

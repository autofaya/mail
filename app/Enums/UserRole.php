<?php

namespace App\Enums;

enum UserRole: string
{
    case PlatformAdmin = 'platform_admin';
    case OrganizationAdmin = 'organization_admin';
    case OrganizationUser = 'organization_user';
}

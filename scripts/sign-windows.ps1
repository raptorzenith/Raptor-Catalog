#requires -Version 7.2
param([switch]$Initialize)
$ErrorActionPreference='Stop'
Set-Location "$PSScriptRoot/.."
$name='RaptorCatalog.Publisher.v2'
if ($Initialize) {
    if ([Security.Cryptography.CngKey]::Exists($name)) {throw 'Key already exists'}
    $params=[Security.Cryptography.CngKeyCreationParameters]::new()
    $params.ExportPolicy=[Security.Cryptography.CngExportPolicies]::None
    $params.KeyUsage=[Security.Cryptography.CngKeyUsages]::Signing
    $key=[Security.Cryptography.CngKey]::Create([Security.Cryptography.CngAlgorithm]::ECDsaP256,$name,$params)
} else {
    $key=[Security.Cryptography.CngKey]::Open($name)
}
$signer=[Security.Cryptography.ECDsaCng]::new($key)
try {
    $public=$signer.ExportSubjectPublicKeyInfoPem()
    if($Initialize) { [IO.File]::WriteAllText("$PWD/bundle.pub",$public) }
    if((Get-Content bundle.pub -Raw).Trim() -cne $public){throw 'Wrong publisher key'}
    $data=[IO.File]::ReadAllBytes("$PWD/catalog.json")
    $sig=$signer.SignData($data,[Security.Cryptography.HashAlgorithmName]::SHA256)
    if(!$signer.VerifyData($data,$sig,[Security.Cryptography.HashAlgorithmName]::SHA256)){throw 'Invalid signature'}
    [IO.File]::WriteAllBytes("$PWD/catalog.sig",$sig)
} finally { $signer.Dispose(); $key.Dispose() }

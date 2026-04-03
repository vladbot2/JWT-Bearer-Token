namespace WEB_API.BLL.Dtos.Auth;

public class TokenDto
{
    public string AccessToken { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Image { get; set; } = string.Empty;
}

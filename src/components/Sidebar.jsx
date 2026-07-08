import {
  House,
  Clapperboard,
  Users,
  ChevronRight,
  User,
  History,
  ListVideo,
  Clock3,
  ThumbsUp,
  PlaySquare,
  Download,
  ShoppingBag,
  Music2,
  Film,
  Crown,
} from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="sidebar">

      {/* Main */}
      <div className="item active">
        <House size={22} />
        <span>Home</span>
      </div>

      <div className="item">
        <Clapperboard size={22} />
        <span>Shorts</span>
      </div>

      <div className="item">
        <Users size={22} />
        <span>Subscriptions</span>
      </div>

      <hr />

      {/* Subscriptions */}
      <h4 className="title">Subscriptions</h4>


      <div className="item">
        <ChevronRight size={18} />
        <span>Show more</span>
      </div>

      <hr />

      {/* You */}
      <div className="heading">
        <span>You</span>
        <ChevronRight size={18} />
      </div>

      <div className="item">
        <User size={22} />
        <span>Your channel</span>
      </div>

      <div className="item">
        <History size={22} />
        <span>History</span>
      </div>

      <div className="item">
        <ListVideo size={22} />
        <span>Playlists</span>
      </div>

      <div className="item">
        <Clock3 size={22} />
        <span>Watch later</span>
      </div>

      <div className="item">
        <ThumbsUp size={22} />
        <span>Liked videos</span>
      </div>

      <div className="item">
        <PlaySquare size={22} />
        <span>Your videos</span>
      </div>

      <div className="item">
        <Download size={22} />
        <span>Downloads</span>
      </div>

      <div className="item">
        <ChevronRight size={18} />
        <span>Show more</span>
      </div>

      <hr />

      {/* Explore */}
      <h4 className="title">Explore</h4>

      <div className="item">
        <ShoppingBag size={22} />
        <span>Shopping</span>
      </div>

      <div className="item">
        <Music2 size={22} />
        <span>Music</span>
      </div>

      <div className="item">
        <Film size={22} />
        <span>Movies</span>
      </div>

      <div className="item">
        <ChevronRight size={18} />
        <span>Show more</span>
      </div>

      <hr />

      {/* More from YouTube */}
      <h4 className="title">More from YouTube</h4>

      <div className="item">
        <Crown size={22} />
        <span>YouTube Premium</span>
      </div>

      <div className="item">
        <Music2 size={22} />
        <span>YouTube Music</span>
      </div>

      <div className="item">
        <PlaySquare size={22} />
        <span>YouTube Kids</span>
      </div>

      <hr />

      {/* Footer */}
      <div className="footer-links">
        <p>Report history</p>
        <p>About Press Copyright Contact us Creators Advertise Developers</p>
        <p>Terms Privacy Policy &amp; Safety</p>
        <p>How YouTube works</p>
        <p>Test new features</p>
        <p>© 2026 Google LLC</p>
      </div>

    </aside>
  );
};

export default Sidebar;
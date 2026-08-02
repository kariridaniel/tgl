import React, { useState } from 'react';
import { TikTokVideo, LandPlot } from '../types';
import { tikTokAccountInfo, sampleTikTokVideos } from '../data/tikTokData';
import { Play, Heart, MessageCircle, Share2, Eye, ShieldCheck, ExternalLink, Calendar, CheckCircle2, PhoneCall, Sparkles, X, ChevronRight, Video } from 'lucide-react';

interface TikTokShowcaseProps {
  onSelectPlot?: (plotId: string) => void;
  onBookSiteVisit: (title: string) => void;
}

export const TikTokShowcase: React.FC<TikTokShowcaseProps> = ({ onBookSiteVisit }) => {
  const [selectedVideo, setSelectedVideo] = useState<TikTokVideo | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'handover' | 'site-visit' | 'tips'>('all');

  const filteredVideos = sampleTikTokVideos.filter((vid) => {
    if (activeTab === 'handover') return vid.category.includes('Title');
    if (activeTab === 'site-visit') return vid.category.includes('Site');
    if (activeTab === 'tips') return vid.category.includes('Tips');
    return true;
  });

  return (
    <section id="tiktok-showcase" className="w-full py-14 sm:py-20 border-t border-white/10 bg-[#080808] text-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Profile Banner */}
        <div className="bg-gradient-to-r from-neutral-900 via-[#121212] to-neutral-900 border border-white/15 rounded-3xl p-6 sm:p-8 mb-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Account Info */}
            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-rose-500 p-1 bg-black overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&auto=format&fit=crop&q=80"
                    alt="tgl_realestate TikTok Profile"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-rose-500 text-white rounded-full p-1 border-2 border-black" title="TikTok Verified Profile">
                  <ShieldCheck size={16} />
                </div>
              </div>

              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white font-['Plus_Jakarta_Sans']">
                    {tikTokAccountInfo.name}
                  </h3>
                  <span className="bg-rose-500/20 text-rose-400 border border-rose-500/40 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                    Official TikTok
                  </span>
                </div>
                <a
                  href={tikTokAccountInfo.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors font-mono inline-flex items-center gap-1"
                >
                  {tikTokAccountInfo.handle}
                  <ExternalLink size={12} />
                </a>
                <p className="text-neutral-300 text-xs sm:text-sm max-w-lg leading-relaxed pt-1">
                  {tikTokAccountInfo.bio}
                </p>
              </div>
            </div>

            {/* TikTok Live Stats Badges & Direct Link */}
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 w-full md:w-auto">
              <div className="bg-black/60 border border-white/10 px-4 py-2.5 rounded-2xl text-center">
                <span className="text-lg font-bold text-white block">{tikTokAccountInfo.followers}</span>
                <span className="text-[10px] uppercase text-neutral-400 font-semibold">Followers</span>
              </div>

              <div className="bg-black/60 border border-white/10 px-4 py-2.5 rounded-2xl text-center">
                <span className="text-lg font-bold text-white block">{tikTokAccountInfo.likes}</span>
                <span className="text-[10px] uppercase text-neutral-400 font-semibold">Total Likes</span>
              </div>

              <div className="bg-black/60 border border-white/10 px-4 py-2.5 rounded-2xl text-center">
                <span className="text-lg font-bold text-white block">{tikTokAccountInfo.videosCount}</span>
                <span className="text-[10px] uppercase text-neutral-400 font-semibold">Tours & Reels</span>
              </div>

              <a
                href={tikTokAccountInfo.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2"
              >
                <Video size={16} />
                Follow @tgl_realestate on TikTok
              </a>
            </div>

          </div>
        </div>

        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-semibold uppercase tracking-wider text-rose-400 mb-2">
              <Sparkles size={14} />
              TikTok Property Tours & Real Client Proof
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-['Plus_Jakarta_Sans']">
              Featured Videos from @tgl_realestate
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            <button
              onClick={() => setActiveTab('all')}
              className={`text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              All TikTok Videos
            </button>
            <button
              onClick={() => setActiveTab('handover')}
              className={`text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'handover'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Title Deed Handovers
            </button>
            <button
              onClick={() => setActiveTab('site-visit')}
              className={`text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'site-visit'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Site Visit Tours
            </button>
            <button
              onClick={() => setActiveTab('tips')}
              className={`text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'tips'
                  ? 'bg-white text-black shadow-md'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Land Buying Tips
            </button>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className="group bg-[#0d0d0d] border border-white/15 rounded-3xl overflow-hidden hover:border-rose-500/50 transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-xl relative"
            >
              {/* Thumbnail Container */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-black">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Category Pill */}
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-rose-300 text-[10px] font-bold px-3 py-1 rounded-full border border-rose-500/30">
                  {video.category}
                </div>

                {/* Duration Badge */}
                <div className="absolute top-3 right-3 bg-black/80 text-white text-[10px] font-mono px-2 py-0.5 rounded-md border border-white/10">
                  {video.duration}
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-rose-500/90 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play size={24} className="ml-1 fill-white" />
                  </div>
                </div>

                {/* Engagement Overlay at bottom of thumbnail */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white bg-black/75 backdrop-blur-md p-2.5 rounded-2xl border border-white/10 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Eye size={13} className="text-cyan-400" />
                    <span>{video.views}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Heart size={13} className="text-rose-400 fill-rose-400" />
                    <span>{video.likes}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageCircle size={13} className="text-amber-400" />
                    <span>{video.comments}</span>
                  </div>
                </div>
              </div>

              {/* Video Title & Details */}
              <div className="p-4 space-y-3">
                <h4 className="text-sm font-bold text-white line-clamp-2 leading-snug group-hover:text-rose-300 transition-colors font-['Plus_Jakarta_Sans']">
                  {video.title}
                </h4>
                
                <p className="text-neutral-400 text-xs line-clamp-2">
                  {video.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                  <span className="text-neutral-400 font-mono text-[11px]">{video.location}</span>
                  
                  <span className="text-rose-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Watch Tour
                    <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom TikTok CTA banner */}
        <div className="mt-12 bg-neutral-900/90 border border-white/15 p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white font-['Plus_Jakarta_Sans']">
              Want to see more live land site visit videos?
            </h4>
            <p className="text-xs text-neutral-300">
              We update @tgl_realestate on TikTok daily with fresh plot releases, title deed handovers, and site visit schedules.
            </p>
          </div>

          <button
            onClick={() => onBookSiteVisit("TikTok Featured Land Tour")}
            className="bg-white text-black font-semibold text-xs sm:text-sm px-6 py-3 rounded-full hover:bg-neutral-200 transition-all cursor-pointer shadow-lg shrink-0 flex items-center gap-2"
          >
            <Calendar size={15} />
            Book Saturday Free Site Visit Bus
          </button>
        </div>

      </div>

      {/* TIKTOK VIDEO MODAL PLAYER */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0f0f0f] border border-white/20 rounded-3xl p-5 sm:p-7 w-full max-w-lg relative shadow-2xl space-y-5">
            
            <button 
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all cursor-pointer z-10"
            >
              <X size={20} />
            </button>

            {/* Video Simulated Header */}
            <div className="flex items-center gap-3 pr-10">
              <div className="w-10 h-10 rounded-full border border-rose-500 overflow-hidden bg-black shrink-0">
                <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=150&auto=format&fit=crop&q=80" alt="TikTok avatar" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{tikTokAccountInfo.name}</h4>
                <a href={selectedVideo.tiktokUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-rose-400 font-mono hover:underline">
                  {tikTokAccountInfo.handle} on TikTok
                </a>
              </div>
            </div>

            {/* Simulated TikTok Video Frame */}
            <div className="relative h-96 rounded-2xl overflow-hidden bg-black border border-white/15">
              <img src={selectedVideo.thumbnailUrl} alt={selectedVideo.title} className="w-full h-full object-cover" />
              
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <a 
                  href={selectedVideo.tiktokUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 transition-transform hover:scale-105"
                >
                  <Play size={18} className="fill-white" />
                  Watch Video directly on TikTok
                </a>
              </div>

              {/* TikTok UI Overlay Simulation */}
              <div className="absolute bottom-4 left-4 right-4 text-xs space-y-2 pointer-events-none">
                <span className="bg-black/70 px-2.5 py-1 rounded-md text-[10px] font-bold text-rose-300 border border-rose-500/30">
                  {selectedVideo.category}
                </span>
                <p className="text-white font-medium line-clamp-2 drop-shadow-md">
                  {selectedVideo.title}
                </p>
              </div>
            </div>

            {/* Stats & Actions inside Modal */}
            <div className="flex items-center justify-around py-2 border-y border-white/10 text-xs text-neutral-300 font-mono">
              <div className="flex items-center gap-1">
                <Eye size={14} className="text-cyan-400" />
                <span>{selectedVideo.views} views</span>
              </div>
              <div className="flex items-center gap-1">
                <Heart size={14} className="text-rose-400 fill-rose-400" />
                <span>{selectedVideo.likes} likes</span>
              </div>
              <div className="flex items-center gap-1">
                <Share2 size={14} className="text-emerald-400" />
                <span>{selectedVideo.shares} shares</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setSelectedVideo(null);
                  onBookSiteVisit(`TikTok Tour: ${selectedVideo.title}`);
                }}
                className="flex-1 bg-white text-black font-semibold text-xs sm:text-sm py-3 px-4 rounded-full hover:bg-neutral-200 transition-all cursor-pointer text-center"
              >
                Inquire & Book Free Site Visit
              </button>

              <a
                href={selectedVideo.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-800 text-white font-semibold text-xs sm:text-sm py-3 px-4 rounded-full hover:bg-neutral-700 transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 border border-white/10"
              >
                Open TikTok App
                <ExternalLink size={14} />
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
